import { Callable, CharacterBody3D, ColorRect, InputEventKey, Label, Node, PackedScene, PathFollow3D, randf, Timer } from "godot";
import { export_object } from "godot.annotations";
import Mob from "./mob";
import { getNode } from "../lib/getnode";
import ScoreLabel from "./score_label";
import Player from "./player";

export default class Main extends Node {


	@export_object(PackedScene)
	mob_scene !: PackedScene;
	// Called when the node enters the scene tree for the first time.
	_ready(): void {	
		getNode<ColorRect>(this, "UserInterface/Retry").hide();
		
	}

	// Called every frame. 'delta' is the elapsed time since the previous frame.
	_process(delta: number): void {

	}

	_on_mob_timer_timeout(): void {
		let mob = this.mob_scene.instantiate() as Mob;
		let mob_spawn_location = getNode<PathFollow3D>(this, "SpawnPath/SpawnLocation");
		mob_spawn_location.progress_ratio = randf();
		mob.initialize(mob_spawn_location.position, getNode<CharacterBody3D>(this, "Player").position);
		this.add_child(mob);

		const scoreLabel = getNode<ScoreLabel>(this, "UserInterface/ScoreLabel");
		mob.squashed.connect(Callable.create(scoreLabel, scoreLabel._on_mob_squashed));
		
	}

	_on_player_hit(): void {
		
		getNode<Timer>(this, "MobTimer").stop();
		getNode<ColorRect>(this, "UserInterface/Retry").show();
	}

	_unhandled_input(event: InputEventKey): void {
		if (event.is_action_pressed("ui_accept") && getNode<ColorRect>(this, "UserInterface/Retry").visible) {
			this.get_tree().reload_current_scene();
		}
	}

	


}
