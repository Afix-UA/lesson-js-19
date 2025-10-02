//    Дано 10 рядків тексту «Hello!» у окремих div. При кліку на якийсь із них усі наступні повинні бути
//    зафарбовані у червоний колір.
class Highlight {
	constructor(cntSelector, title) {
		this.cntSelector = cntSelector;
		this.title = title;
	}
	get Container() {
		if (!this._container) {
			this._container = document.querySelector(this.cntSelector);
		}
		return this._container;
	}
	createDiv() {
		for (let i = 0; i < 10; i++) {
			const divItem = document.createElement("div");
			divItem.innerText = this.title;
            divItem.addEventListener("click", this.listener.bind(this));
			this.Container.append(divItem);
		}
	}
	listener(e) {
		console.log(e);
		let next = e.target.nextElementSibling;
		while (next) {
			next.style.background = "red";
			next = next.nextElementSibling;
		}
	}
	render() {
		this.createDiv();
	}
}
const highlight1 = new Highlight(".task__container", "hello");
highlight1.render();
