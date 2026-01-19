import { CharacterBody3D, Variant } from "godot";
import { export_, export_var } from "godot.annotations";

export default class Player extends CharacterBody3D {

	//定义可导出的属性
	@export_var(Variant.Type.TYPE_FLOAT)
	speed: number = 14.0;


	// Called when the node enters the scene tree for the first time.
	_ready(): void {
		console.log("Player ready");
	}

	// Called every frame. 'delta' is the elapsed time since the previous frame.
	_process(delta: number): void {
	}
}
