import { AnimationPlayer, Basis, CharacterBody3D, Input, KinematicCollision3D, Node3D, Object, Range, Signal, Variant, Vector2, Vector3 } from "godot";
import { Export, export_, export_var, ExportSignal } from "godot.annotations";
import { getNode } from "../lib/getnode";
import { GodotMath } from "../lib/math";
import { Node } from "godot";
import Mob from "./mob";

export default class Player extends CharacterBody3D {
	// 导出信号 hit 当玩家被敌人撞到时触发
	@ExportSignal()
	declare hit: Signal<() => void>;

	//定义可以直接显示在编辑器中的属性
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
		//定义移动方向向量
		let direction = new Vector3(Vector3.ZERO);
		// 计算移动方向向量
		//判断水平运动方向
		// 水平X轴方向(左右)
		if (Input.is_action_pressed("move_left")) {
			direction.x -= 1.0;
		}
		if (Input.is_action_pressed("move_right")) {
			direction.x += 1.0;
		}
		//水平Y轴方向（前后）
		if (Input.is_action_pressed("move_forward")) {
			direction.z -= 1.0;
		}
		if (Input.is_action_pressed("move_back")) {
			direction.z += 1.0;
		}
		//按下了方向键（方向向量不为0）
		if (Vector3.NOT_EQUAL(direction, Vector3.ZERO)) {
			direction = direction.normalized();
			//根据方向向量设置玩家模型的旋转角度
			getNode<Node3D>(this, "Pivot").basis = Basis.looking_at(direction);
			//移动中时，移动动画播放速度4倍
			getNode<AnimationPlayer>(this, "AnimationPlayer").speed_scale = 4;
			
		} else {
			//未按下方向键时，移动动画播放速度1倍
			getNode<AnimationPlayer>(this, "AnimationPlayer").speed_scale = 1;			
		}

		//根据水平方向向量计算目标水平速度
		this.target_velocity.x = direction.x * this.speed;
		this.target_velocity.z = direction.z * this.speed;

		//判断垂直方向逻辑
		if (!this.is_on_floor()) {
			//在空中时候，计算Y轴方向速度向量
			this.target_velocity.y = this.target_velocity.y - (this.fall_acceleration * delta);
		}
		//判断是否按下跳跃键，且在地面上		
		if (this.is_on_floor() && Input.is_action_pressed("jump")) {
			//按下跳跃键，计算Y轴方向速度向量
			this.target_velocity.y = this.jump_impulse;
		}

		//判断是否有碰撞体，因为模型碰撞的瞬间引擎可能返回多次碰撞结果，所以要使用for循环进行判定，详见 https://docs.godotengine.org/en/stable/getting_started/first_3d_game/06.jump_and_squash.html
		for (let i = 0; i < this.get_slide_collision_count(); i++) {
			//获取当前碰撞体
			let collision = this.get_slide_collision(i) as KinematicCollision3D;
			//结果为空，跳过当前循环
			if (collision.get_collider() == null) {
				continue;
			}
			//判断碰撞对象是否在mob分组内
			if ((collision.get_collider() as Node).is_in_group("mob")) {
				//获取本次碰撞的敌人实例
				let mob = collision.get_collider() as Mob;
				//判断物体之间的碰撞是否为顶部碰撞（垂直向上的向量与碰撞体法线向量点积大于0.1）
				if (Vector3.UP.dot(collision.get_normal()) > 0.1) {
					//玩家与敌人顶部碰撞，敌人被压扁
					mob.squash();
					//玩家Y轴方向速度向量为跳跃速度向量（视觉效果踩在头顶弹了一下）
					this.target_velocity.y = this.jump_impulse;
					break;
				}
			}
		}

		//设置玩家速度向量
		this.velocity = this.target_velocity;
		//向速度方向移动
		this.move_and_slide();
		//根据Y轴方向速度向量，设置玩家模型的旋转角度
		getNode<Node3D>(this, "Pivot").rotation.x = Math.PI / 6 * this.velocity.y / this.jump_impulse;
	}

	//当玩家与敌人碰撞时，触发
	_on_mob_detector_body_entered(body: Node): void {
		this.die();
	}

	//当玩家死亡时，触发
	die(): void {
		//发出hit信号
		this.emit_signal("hit");
		//删除当前单位
		this.queue_free();
	}
}
