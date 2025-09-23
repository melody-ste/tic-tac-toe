export default class Memento {
    constructor() {
        this.values = [];
        this.index = -1;
    }

    addElement(element) {
        this.values.splice(this.index + 1, this.values.length);
        this.values.push(JSON.stringify(element));
        this.index++;
        this.saveToLocalStorage();
    }

    undo() {
        if (this.index > 0) {
            this.index--;
            this.saveToLocalStorage();
            return JSON.parse(this.values[this.index]);
        }
        return null;
    }

    redo() {
        if (this.index < this.values.length - 1) {
            this.index++;
            this.saveToLocalStorage();
            return JSON.parse(this.values[this.index]);
        }
        return null;
    }

    getCurrent() {
        return this.index >= 0 ? JSON.parse(this.values[this.index]) : null;
    }

    saveToLocalStorage() {
        localStorage.setItem("morpion_memento", JSON.stringify({
            values: this.values,
            index: this.index
        }));
    }

    loadFromLocalStorage() {
        const data = localStorage.getItem("morpion_memento");
        if (data) {
            const parsed = JSON.parse(data);
            this.values = parsed.values || [];
            this.index = parsed.index ?? -1;
        }
    }
}
