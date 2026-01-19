import { AnimationPlayer, CharacterBody3D, cos, float64, Node2D, randf_range, randi_range, Signal, Variant, Vector3 } from "godot";
import { ClassMemberDecorator, ClassValueMemberDecoratorContext, createClassBinder, Decorator, export_var, ExportSignal, GObjectConstructor, Help, help, onready, rpc, RPCConfig, signal } from "godot.annotations";
import { GodotMath } from "../lib/math";
import { getNode } from "../lib/getnode";


export default class Mob extends CharacterBody3D {

	
	@signal()
	declare squashed: Signal<() => void> ;
	//定义可导出的属性
	/** 最小速度（m/s） */
	@help("最小速度（m/s）")
	@export_var(Variant.Type.TYPE_FLOAT)
	min_speed: number = 10.0;
	/** 最大速度（m/s） */
	@help("最大速度（m/s）")
	@export_var(Variant.Type.TYPE_FLOAT)
	max_speed: number = 18.0;



	// Called when the node enters the scene tree for the first time.
	_ready(): void {		
		
	}

	// Called every frame. 'delta' is the elapsed time since the previous frame.
	_process(delta: number): void {
	}

	_physics_process(delta: float64): void {
		this.move_and_slide();
	}

	_on_visible_on_screen_notifier_3d_screen_exited(): void {
		this.queue_free();
	}

	initialize(start_positon: Vector3, player_position: Vector3): void {
		this.look_at_from_position(start_positon, player_position, Vector3.UP);
		this.rotate_y(randf_range(-Math.PI / 4, Math.PI / 4));
		let random_speed = randi_range(this.min_speed, this.max_speed);
		this.velocity = GodotMath.MUL_3d(Vector3.FORWARD, random_speed);
		this.velocity = this.velocity.rotated(Vector3.UP, this.rotation.y);
		getNode<AnimationPlayer>(this, "AnimationPlayer").speed_scale = random_speed / this.min_speed;
	}

	squash(): void {

		this.emit_signal("squashed");
		this.queue_free();
	}
}
