import { EventEmitter } from "node:events";

function createDOMElement() {

    const emitter = new EventEmitter();

    return {

        addEventListener(eventName, callback) {
            emitter.on(eventName, callback);
        },

        // similar to removeEventListener()
        removeEventListener(eventName, callback) {
            emitter.off(eventName, callback);
        },

        // similar to dispatchEvent()
        dispatchEvent(event) {
            emitter.emit(event.type, event);
        }
    };
}

// Create a DOM-like object
const button = createDOMElement();

button.addEventListener("click", () => {
    console.log("button clicked");
});

// Event listener
function handleClick(event) {
    console.log("button clicked!");
    console.log(`event type: ${event.type}`);
    console.log(`message: ${event.detail}`);
}

// Register event
button.addEventListener("click", handleClick);

// Trigger event
button.dispatchEvent({
    type: "click",
    detail: "hello from node.js"
});

// Remove listener
button.removeEventListener("click", handleClick);
























