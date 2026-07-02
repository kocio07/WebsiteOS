var terazniejszyczas = new Date().toLocaleString();
var timeText = document.querySelector("#timeElement");
timeText.innerHTML = terazniejszyczas;

function updateTime() {
    var terazniejszyczas = new Date().toLocaleString();
    var timeText = document.querySelector("#timeElement");
    timeText.innerHTML = terazniejszyczas;
}

setInterval(updateTime, 1000);

dragElement(document.getElementById("welcomebox"));

function dragElement(element) {
    var initialX =0;
    var initialY =0;
    var currentX = 0;
    var currentY =0;

    if (document.getElementById(element.id + "header")) {
        document.getElementById(element.id +"header").onmousedown = startDraging;

    } else {
        element.onmousedown = startDraging;
    }

    function startDraging(e) {
        e = e || window.event;
        e.preventDefault();
        initialX = e.clientX;
        initialY = e.clientY;
        document.onmouseup = stopDraging;
        document.onmousemove = dragElement;

    }
    function dragElement(e) {
        e = e || winddow.event;
        e.preventDefault();
        currentX = initialX - e.clientX
        currentY = initialY - e.clientY;
        initialX = e.clientX;
        initialY = e.clientY;

        element.style.top = (element.offsetTop - currentY) + "px"; 
        element.style.left = (element.offsetLeft - currentX) + "px";
    }
    function stopDraging() {
        document.onmouseup = null;
        document.onmousemove = null;
    }
    if (document.getElementById(elmnt.id + "header")) {
	
	document.getElementById(elmnt.id + "header").onmousedown = dragMouseDown;
} else {
	
	elmnt.onmousedown = dragMouseDown;
}
}

