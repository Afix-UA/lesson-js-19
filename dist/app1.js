//    Задача 2.
//  Дано 5 елементів input.
//  При введенні значення у якийсь із них необхідно автоматично заповнювати інші (усі попередні у спадному порядку(кожен попередній має значення на 1 менше за наступний),
//  усі наступні на 1 більше (кожен наступне на 1 більше за попереднього)
class CreateInput {
	constructor(placeholder, value) {
		this.placeholder = placeholder;
		this.value = value;
	}
	create() {
		const input = document.createElement("input");
		input.placeholder = this.placeholder;
		input.value = this.value || 0;
		return input;
	}
	render() {
		return this.create();
	}
}

class StepInputs {
	constructor(count, container) {
		this.count = count;
		this.container = container;
		this.inputs = [];
	}
	changeValue(e) {
		const input = e.target;
		const value = parseFloat(input.value);
		const index = this.inputs.indexOf(input);

		for (let i = index - 1; i >= 0; i--) {
			this.inputs[i].value = value - (index - i);
		}

		for (let i = index + 1; i < this.inputs.length; i++) {
			this.inputs[i].value = value + (i - index);
		}
	}
	createInputs() {
		for (let i = 0; i < this.count; i++) {
			const input = new CreateInput("hallo", 1).render();
			input.addEventListener("change", this.changeValue.bind(this));
			this.inputs.push(input);
		}
	}
	render() {
		this.createInputs();
		for (const input of this.inputs) {
			this.container.append(input);
		}
	}
}
const cnt = document.querySelector(".task__container");
const stepInputs = new StepInputs(10, cnt).render();
