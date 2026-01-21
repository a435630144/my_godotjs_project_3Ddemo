import { Callable, CharacterBody3D, ColorRect, InputEventKey, Label, Node, PackedScene, PathFollow3D, randf, Timer } from "godot";
import { export_object } from "godot.annotations";
import Mob from "./mob";
import { getNode } from "../lib/getnode";
import ScoreLabel from "./score_label";
import Player from "./player";

export default class Main extends Node {

	//定义可以直接显示在编辑器中的属性
	/** 用于加载敌人场景 */
	@export_object(PackedScene)
	mob_scene !: PackedScene;
	// Called when the node enters the scene tree for the first time.
	_ready(): void {	
		getNode<ColorRect>(this, "UserInterface/Retry").hide();		
	}

	// Called every frame. 'delta' is the elapsed time since the previous frame.
	_process(delta: number): void {

	}
		
		// 当敌人定时器超时时，生成敌人
		_on_mob_timer_timeout(): void {
		//实例化一个敌人节点
		let mob = this.mob_scene.instantiate() as Mob;
			//设置敌人节点的初始位置为随机位置，SpawnPath用于定义敌人生成起点的路径，SpawnLocation为SpawnPath上的一个点
		let mob_spawn_location = getNode<PathFollow3D>(this, "SpawnPath/SpawnLocation");
		//返回SpawnPath上的一个随机点
		mob_spawn_location.progress_ratio = randf();
		//初始化敌人节点（设置模型对象速度，朝向，位置...）
		mob.initialize(mob_spawn_location.position, getNode<CharacterBody3D>(this, "Player").position);
		//将实例化的敌人节点添加到Main场景中
		this.add_child(mob);

		const scoreLabel = getNode<ScoreLabel>(this, "UserInterface/ScoreLabel");
		mob.squashed.connect(Callable.create(scoreLabel, scoreLabel._on_mob_squashed));
		
	}

	// 当玩家被敌人撞到时，调用此方法
	_on_player_hit(): void {
		// 玩家被敌人撞到，停止敌人定时器
		getNode<Timer>(this, "MobTimer").stop();
		// 玩家被敌人撞到，显示重试按钮
		getNode<ColorRect>(this, "UserInterface/Retry").show();
	}
		

	// 当玩家点击重试按钮时，调用此方法
	_unhandled_input(event: InputEventKey): void {		
		if (event.is_action_pressed("ui_accept") && getNode<ColorRect>(this, "UserInterface/Retry").visible) {
			// 点击重试按钮，重新加载当前场景
			this.get_tree().reload_current_scene();
		}
	}

	


}
