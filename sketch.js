//Austin Emberlin
//CMST 103 Final Project
//12/15/2021
//Shout out to Daniel Schiffman of Coding Train for helping me figure out how to use teachable machine, importing my ML //model, and setting up the classifyer.

//INSTRUCTIONS
//The paddle moving to motion will only work if the ML model is trained to you specifically.
//To train the model to you, go to "https://teachablemachine.withgoogle.com/train/image"
//and change "Class 1" to say "Left", "Class 2" to say "Right", then under that click "Add a class"
//and change "Class 3" to "Nothing". Next click "Webcam" under the class named "Left". You will need
//to allow Teachable Machine access to your camera by clicking "Allow" when the alert pops up. 

//You should see yourself in the frame now. Hold up your left hand and click "Hold to record"
//for a few seconds so you can have a couple hundred pictures. Repeat for the class labeled "Right" but
//you will hold up your right hand instead of the left hand. Repeat for the class labaled "Nothing" but 
//you will not hold up any hands. This is so the paddle will not move if you are not holding up a hand. 
//If you cannot hold down the mouse to take pictures, you can click the gear icon for settings and click
//"Hold to record" to turn it off. It will automatically be set to where after you click the record button,
//it will wait two seconds then take photos for six seconds. 
//
//Next, you will click on "Train Model" near the middle of the screen.
//******IT IS IMPORTANT TO NOT SWITCH TABS AND KEEP YOUR BROWSER OPEN WHILE IT IS TRAINING THE MODEL******
//When it is done training the model you will be able to test your model by holding up either hand and it will
//tell you the percentage it believes is which label. If it is inaccurate then it will need more training data,
//meaning you will need to go back and take more photos to give the model more data.
//
//If everything is working well this far, you can click on "Export Model" then click "Upload my model".
//After a few seconds, it will give you a link which you will copy and paste below into the variable "modelURL".
//Everything should be all set up at that point and the game should work specifically to the player who trained
//the model. The goal is to bounce the ball off the paddle as many times as possible. If the ball hits the bottom
//of the canvas three times then the game is over and the final score will appear. 

//Move the paddle left or right by holding up your left or right hand.

let xBall = 50;
let yBall = 50;
let xSpeed = (2, 7);
let ySpeed = (-7, -2);
let score = 0;
let life = 3;
let moveX = 200;
let paddleWidth = 110;

//The video
let video;
//Label from teachable machine model
let label = "Waiting...";
//The classifier
let classifier;
let modelURL = "https://teachablemachine.withgoogle.com/models/6AePAZgEl/";

//Load the model! This simply adds in the model URL from above and links to the json file so it can access the model info such as labels
function preload() {
  classifier = ml5.imageClassifier(modelURL + "model.json");
}

function setup() {
  createCanvas(400, 400);

  //Create the video
  video = createCapture(VIDEO);
  video.hide();

  //Start classifying
  classifyVideo();
}

//Classify the video
function classifyVideo() {
  classifier.classify(video, gotResults);
}

//Get the classification
function gotResults(error, results) {
  //Something went wrong!
  if (error) {
    console.error(error);
    return;
  }
  //Store the label and classify again!
  label = results[0].label;
  classifyVideo();
}

function draw() {
  //Background
  background(0);

  push();
  //Move image by the width of image to the left
  translate(video.width*0.8, 0);
  //Then scale it by -1 in the x-axis
  //to flip the image
  scale(-1, 1);
  //Display video
  image(video, 0, 0);
  pop();

  //Label text size and display
  textSize(32);
  textAlign(CENTER);
  fill("#512888");
  text(label, width / 2 - 10, 40);

  //Paddle creation and set to start at moveX (200)
  fill("#512888");
  rect(moveX, height-25, paddleWidth, 15);

  //Functions
  move();
  display();
  bounce();
  paddle();
  movePaddle();
  lifeCounter();

  //Score and life counter
  fill("#512888");
  textSize(32);
  textAlign(LEFT);
  text("Score: " + score, width*0.7 - 15, 40);
  text("Tries: " + life, width*0.1 - 25, 40);
}

//Ball Functions
function move() {
  xBall += xSpeed;
  yBall += ySpeed;
}

function bounce() {
  if (xBall < 10 || xBall > width - 10) {
    xSpeed *= -1;
  }
  if (yBall < 10 || yBall > height - 10) {
    ySpeed *= -1;
  }
}

function display() {
  fill("#512888");
  ellipse(xBall, yBall, 20, 20);
}

//Bounce ball off Paddle
function paddle() {
  if (xBall > moveX && xBall < moveX + paddleWidth && yBall + 10 >= height-25) {
    xSpeed *= -1;
    ySpeed *= -1;
    score++;
  }
  if (moveX <= 1) {
    moveX = 1;
  }
  if (moveX >= width - paddleWidth) {
    moveX = width - paddleWidth - 1;
  }
}

//Move the paddle based on labels from the model created in teachable machine
function movePaddle() {
  if (label === "Left") {
    moveX = moveX - 5;
  } else if (label === "Right") {
    moveX = moveX + 5;
  }
}

//Subtracts one life each time the ball misses the paddle and hits the bottom of the canvas
function lifeCounter() {
  if (yBall > height - 10) {
    life = life - 1;
  }
  //Once life hits zero then the game is over and final score is shown
  if (life == 0) {
    background("red");
    textAlign(CENTER);
    text("GAME OVER", width / 2, height / 2);
    text("Your final score: " + score, width / 2, height / 2 + 40);
    xBall = width / 2;
    yBall = width / 2;
    xSpeed = 0;
    ySpeed = 0;
  }
}
