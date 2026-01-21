import { AnimationPlayer, CharacterBody3D, cos, float64, Node2D, randf_range, randi_range, Signal, Variant, Vector3 } from "godot";
import { ClassMemberDecorator, ClassValueMemberDecoratorContext, createClassBinder, Decorator, export_var, ExportSignal, GObjectConstructor, Help, help, onready, rpc, RPCConfig, signal } from "godot.annotations";
import { GodotMath } from "../lib/math";
import { getNode } from "../lib/getnode";


export default class Mob extends CharacterBody3D {

	//导出信号 squashed 当敌人被撞到时触发
	@signal()
	declare squashed: Signal<() => void> ;
	//定义可以直接显示在编辑器中的属性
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
	// 敌人移动逻辑
	_physics_process(delta: float64): void {
		// 敌人向速度方向移动
		this.move_and_slide();
	}
	// 敌人离开屏幕时，从场景中移除
	_on_visible_on_screen_notifier_3d_screen_exited(): void {
		this.queue_free();
	}
	// 初始化敌人位置和速度
	initialize(start_positon: Vector3, player_position: Vector3): void {
		// 敌人看向玩家位置
		this.look_at_from_position(start_positon, player_position, Vector3.UP);
		// 敌人随机旋转一定角度
		this.rotate_y(randf_range(-Math.PI / 4, Math.PI / 4));
		// 计算随机速度值
		let random_speed = randi_range(this.min_speed, this.max_speed);
		// 计算敌人速度向量（朝向正前）
		this.velocity = GodotMath.MUL_3d(Vector3.FORWARD, random_speed);
		// 敌人速度向量 = 敌人速度向量 旋转 敌人旋转角度
		this.velocity = this.velocity.rotated(Vector3.UP, this.rotation.y);
		// 设置敌人动画速度比例，用于控制动画播放速度（1-1.8倍）
		getNode<AnimationPlayer>(this, "AnimationPlayer").speed_scale = random_speed / this.min_speed;
	}

	squash(): void {
		// 敌人被撞时，发出 squashed 信号
		this.emit_signal("squashed");
		// 删除当前单位
		this.queue_free();
	}
}
