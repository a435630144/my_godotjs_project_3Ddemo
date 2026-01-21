import { Label } from "godot";

export default class ScoreLabel extends Label {
	//定义当前得分
	private _score: number = 0;
	// Called when the node enters the scene tree for the first time.
	_ready(): void {

	}

	// Called every frame. 'delta' is the elapsed time since the previous frame.
	_process(delta: number): void {
	}

	//当敌人被踩时，触发
	_on_mob_squashed(): void {
		//得分加1
		this._score += 1;
		//更新得分文本
		this.text = "得分:" + this._score.toString();
	}

}
