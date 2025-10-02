// Задача 3.
// Дано 5 випадковим чином згенерованих нумерованих списків з рандомними числами (кількість елементів у списку випадкова від 1 до 10, елементи випадкові – від 1 до 100).
//  При натисненні на кнопку нумеровані списки з парною кількістю елементів зафарбувати у зелений колір, інші у червоний.
class RandomNumber {
	constructor(min, max) {
		this.min = parseFloat(min);
		this.max = parseFloat(max);
		this.random = null;
		this.Random;
	}

	get Random() {
		if (this.random === null) {
			this.random =
				Math.floor(Math.random() * (this.max - this.min + 1)) +
				this.min;
		}
		return this.random;
	}
}
class List {
	generateLi(minCount = 1, maxCount = 10, countEl = 100) {
		const arrLi = [];
		const numRandom = new RandomNumber(minCount, maxCount).Random;
		for (let i = 0; i < numRandom; i++) {
			const numRandomText = new RandomNumber(1, countEl).Random;
			const li = document.createElement("li");
			li.className = "item";
			li.innerText = numRandomText;
			arrLi.push(li);
		}
		return arrLi;
	}
	createUl() {
		const ul = document.createElement("ul");
		ul.className = "list";
		ul.append(...this.generateLi());
		return ul;
	}
	render() {
		const ul = this.createUl();
		return ul;
	}
}
class GenerateRandomLists {
	constructor(countLists = 5, btntitle = "я кнопка") {
		this.countLists = countLists;
		this.btntitle = btntitle;
		this.render;
	}
	actionBtn() {
		this.fragment.childNodes.forEach((item) => {
			if (item.children.length % 2 === 0) {
				item.style.backgroundColor = "lightgreen";
			} else {
				item.style.backgroundColor = "lightcoral";
			}
		});
		this.btnAction.disabled = true;
	}
	createBtn(title) {
		const btn = document.createElement("button");
		btn.className = "task__btn";
		btn.textContent = title;
		btn.addEventListener("click", this.actionBtn.bind(this));
		this.btnAction = btn;
		this.fragment.append(btn);
	}

	render() {
		const fragment = document.createElement("div");
		fragment.className = "fragment";
		for (let i = 0; i < this.countLists; i++) {
			fragment.append(new List().render());
		}

		this.fragment = fragment;
		this.createBtn(this.btntitle);
		return fragment;
	}
}

const cnt = document.querySelector(".task__container");

const lists = new GenerateRandomLists(5).render();
const list = new List(1, 10, 100).render();
// console.log(list);
// console.log(lists);
cnt.append(lists);
