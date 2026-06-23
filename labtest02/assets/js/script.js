
function changeText() {
    document.getElementById("demo").innerHTML = "Name: liang haozhe ，Student ID：24009722";
}

function calculate(operation) {
    var num1 = parseFloat(document.getElementById("num1").value);
    var num2 = parseFloat(document.getElementById("num2").value);
    var result = 0;
    
 
    if (isNaN(num1) || isNaN(num2)) {
        document.getElementById("result").innerHTML = "Please enter valid numbers";
        return;
    }
    

    if (operation === 'add') {
        result = num1 + num2;
        document.getElementById("result").style.color = "green"; 
    } else if (operation === 'subtract') {
        result = num1 - num2;
        document.getElementById("result").style.color = "red"; 
    } else if (operation === 'multiply') {
        result = num1 * num2;
        document.getElementById("result").style.color = "blue"; 
    } else if (operation === 'divide') {
        if (num2 === 0) {
            document.getElementById("result").innerHTML = "Cannot divide by zero";
            return;
        }
        result = num1 / num2;
        document.getElementById("result").style.color = "orange"; 
    }
    
    document.getElementById("result").innerHTML = "Result: " + result;
}

var numbers = [23, 67, 45, 89, 12];

window.onload = function() {
    var text = "Numbers: ";
    for (var i = 0; i < numbers.length; i++) {
        text += numbers[i];
        if (i < numbers.length - 1) {
            text += ", ";
        }
    }
    document.getElementById("arrayDisplay").innerHTML = text;
};


function findLargest() {
    var largest = numbers[0];
    for (var i = 1; i < numbers.length; i++) {
        if (numbers[i] > largest) {
            largest = numbers[i];
        }
    }
    document.getElementById("largest").innerHTML = "Largest: " + largest;
}


$(document).ready(function() {
    
    $("#hideBtn").click(function() {
        $("#myPara").hide();
    });
    
 
    $("#showBtn").click(function() {
        $("#myPara").show();
    });
    
    
    $("#toggleBtn").click(function() {
        var r = Math.floor(Math.random() * 256);
        var g = Math.floor(Math.random() * 256);
        var b = Math.floor(Math.random() * 256);
        var randomColor = "rgb(" + r + "," + g + "," + b + ")";
        $("body").css("background-color", randomColor);
    });
});


$(document).ready(function() {
    $("#animBtn").click(function() {
        $("#box").animate({
            left: '200px',      
            width: '200px',     
            height: '200px',    
            opacity: '0.5'     
        }, 1300);  
    });
});
