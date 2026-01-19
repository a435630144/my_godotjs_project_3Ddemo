import { Label } from "godot";

export default class ScoreLabel extends Label {
	private _score: number = 0;
	// Called when the node enters the scene tree for the first time.
	_ready(): void {

	}

	// Called every frame. 'delta' is the elapsed time since the previous frame.
	_process(delta: number): void {
	}

	_on_mob_squashed(): void {
		
		this._score += 1;
		this.text = "Score:" + this._score.toString();
	}

}
