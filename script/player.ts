import { AnimationPlayer, Basis, CharacterBody3D, Input, KinematicCollision3D, Node3D, Object, Range, Signal, Variant, Vector2, Vector3 } from "godot";
import { Export, export_, export_var, ExportSignal } from "godot.annotations";
import { getNode } from "../lib/getnode";
import { GodotMath } from "../lib/math";
import { Node } from "godot";
import Mob from "./mob";

export default class Player extends CharacterBody3D {

	@ExportSignal()
	declare hit: Signal<() => void>;

	//定义可导出的属性	
	@Export(Variant.Type.TYPE_INT)
	speed: number = 14.0;

	@export_var(Variant.Type.TYPE_INT)
	fall_acceleration: number = 75;

	@export_var(Variant.Type.TYPE_INT)
	jump_impulse: number = 20;

	@export_var(Variant.Type.TYPE_INT)
	bounce_impulse: number = 16;

	//定义变量
	private target_velocity: Vector3 = new Vector3(); //移动方向向量


	// Called when the node enters the scene tree for the first time.
	_ready(): void {



	}

	// Called every frame. 'delta' is the elapsed time since the previous frame.
	_process(delta: number): void {



	}

	_physics_process(delta: number): void {
		// let direction = new Vector3(Vector3.ZERO);
		let direction = new Vector3(Vector3.ZERO);
		if (Input.is_action_pressed("move_left")) {
			direction.x -= 1.0;
		}
		if (Input.is_action_pressed("move_right")) {
			direction.x += 1.0;
		}
		if (Input.is_action_pressed("move_forward")) {
			direction.z -= 1.0;
		}
		if (Input.is_action_pressed("move_back")) {
			direction.z += 1.0;
		}

		if (Vector3.NOT_EQUAL(direction, Vector3.ZERO)) {
			direction = direction.normalized();
			getNode<Node3D>(this, "Pivot").basis = Basis.looking_at(direction);

			getNode<AnimationPlayer>(this, "AnimationPlayer").speed_scale = 4;
			console.log("动画提速", getNode<AnimationPlayer>(this, "AnimationPlayer").speed_scale);
		} else {
			getNode<AnimationPlayer>(this, "AnimationPlayer").speed_scale = 1;
			console.log("动画减速", getNode<AnimationPlayer>(this, "AnimationPlayer").speed_scale);
		}



		this.target_velocity.x = direction.x * this.speed;
		this.target_velocity.z = direction.z * this.speed;

		if (!this.is_on_floor()) {
			this.target_velocity.y = this.target_velocity.y - (this.fall_acceleration * delta);
		}
		if (this.is_on_floor() && Input.is_action_pressed("jump")) {
			this.target_velocity.y = this.jump_impulse;
		}

		for (let i = 0; i < this.get_slide_collision_count(); i++) {
			let collision = this.get_slide_collision(i) as KinematicCollision3D;

			if (collision.get_collider() == null) {

				continue;
			}
			if ((collision.get_collider() as Node).is_in_group("mob")) {

				let mob = collision.get_collider() as Mob;
				if (Vector3.UP.dot(collision.get_normal()) > 0.1) {

					mob.squash();

					break;
				}
			}
		}


		this.velocity = this.target_velocity;
		this.move_and_slide();

		getNode<Node3D>(this, "Pivot").rotation.x = Math.PI / 6 * this.velocity.y / this.jump_impulse;
	}

	_on_mob_detector_body_entered(body: Node): void {
		this.die();
	}

	die(): void {

		this.emit_signal("hit");
		this.queue_free();
	}
}
