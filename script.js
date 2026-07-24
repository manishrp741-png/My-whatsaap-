const input = document.querySelector("input");
const button = document.querySelector("button");
const messages = document.querySelector(".messages");

button.onclick = function () {
    const text = input.value.trim();

    if (text === "") return;

    const msg = document.createElement("div");
    msg.className = "me";
    msg.textContent = text;

    messages.appendChild(msg);

    input.value = "";
    messages.scrollTop = messages.scrollHeight;
};

input.addEventListener("keypress", function(e){
    if(e.key==="Enter"){
        button.click();
    }
});
