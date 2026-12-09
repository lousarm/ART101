
$(document).ready(function() {
//I will be leaving personal notes for myself and also for whoever views this in case I forget what does what. I will also be leaving some of my findings that are interesting that I learned along the way
//$(document).ready(function() {}) prevents stuff from loading, but lets it load after jquery finishes doing its stuff, it needs to be preprared. So it pulls 2 cards and then discards 2 so its like really good for sly build.
    //let is declaring a variable and its contents inside, and whatever is inside is adjustable/changeable. const is the same thing, but the contents inside cannot be changed whatsoever. its good to use const in case yoyu accidently change the values of it and mess up everything.
    let currentCustomer = null;

    let score = 0;
    let wrongOrders = 0;

    let customerActive = false;
    let gameEnded = false;

    const MAX_CORRECT_ORDERS = 12;
    const MAX_WRONG_ORDERS = 3;
// Flavor IDs:
// 1 = Gasoline
// 2 = Chocolate
// 3 = Fish
// 4 = Grass
// 5 = ??? (This was going to be an additional flavor but I ran out of time, so your forced to get the order wrong here. Only the vending machine anomaly requests this mysterious flavor)
    const customers = [
        {
            name: "Boxer",
            orders: [1, 2],
            image: "boxer1.png",
            greeting: [
                "My fists are made for fighting, but today they're made for holding two ice cream cones.. Can I get ",
                "I worked up a sweat today! I need "
            ],
            orderdialogue: {
                1:[
                    "some gasoline.",
                    "that yellow energizing one."
                ],
                2:[
                    "an empowering dark flavor.",
                    "that brown stuff."
                ],
            },
            wrong: [
                "If I catch you here tomorrow, you are destroyed.",
                "I'm gonna jam these spikes gloves in your face with maximum kinetic energy.",
                "...Rough, that's unfortunate."
            ],
            right: [
                "Thank you, now how do I get these gloves off...",
                "Pretty delicious, this is what I needed today.",
            ]
        },

        {
            name: "Fluffy",
            orders: [1, 2, 3, 4],
            image: "fluffy.png",
            greeting: [
                "'this puffball looking thing seems to be staring at ",
                "'it stares at you intently while drooling. It glances back at you and ",
                "'It bounces over here with a desire so strong, you can see it in it's eyes. It definitely wants "
            ],
            orderdialogue: {
                1: [
                    "the gasoline.'"
                ],
                2:[
                    "the chocolate.'"
                ],
                3: [
                    "the fish'"
                ],
                4:[
                    "the grass.'"
                ],
            },
            wrong: [
                "Disgusting!",
                "'It pukes in front of you then bounces away away.'",
                "Ew!",
            ],
            right: [
                "Yum!",
                "Yummy, how do I pick it up?",
                "'It eats the ice cream instantly while keeping eye-contact with you the whole time.'",
                "'You place the ice cream in front of it. It smiles before walking away, not even eating the ice cream.'"
            ]
        },

        {
            name: "Empty Shell",
            orders: [2, 3],
            image: "emptyshell.png",
            greeting: [
                "My part-time job protecting the bank has me working all day and I must admit I am quite hot. I would like something to cool me down, something like ",
                "See this spoon? I want ",
                "My lady has sent me here for some refreshments, notably 'only a spoonful'. She requires "
            ],
            orderdialogue: {
                2:[
                    "a brown sugary delicacy",
                    "a flavor that is harvested off a tropical evergreen tree native to South and Central America."
                ],
                3:[
                    "a pungent marine flavor",
                    "a toadpole."
                ],
            },
            wrong: [
                "My word! What a disgusting aroma, this is not what I requested!",
                "You tarnish the reputation of ice cream.",
                "How foul!"
            ],
            right: [
                "This is satisfactory.",
                "This will do.",
                "Splendid, how refined."
            ]
        },

        {
            name: "Vending Machine Anomaly",            
            image: "vendingmachine.png",
            orders: [1, 3, 5],
            greeting: [
                "I WANT ICE CREAM THAT IS ",
                "DO YOU HAVE IT? A FLAVOR THAT IS ",
                "I CRAVE FOR "
            ],
            orderdialogue: {
                1: [
                    "GASOLINE.",
                    "ENERGIZING FLUIDS.",
                    "A PETROLEUM BASED ICE CREAM.",
                ],
                3: [
                    "SOMETHING FISHY.",
                    "A GREEN THING WITH ORANGE EYES."
                ],
                5: [
                    "A MYSTERIOUS FLAVOR PERCHANCE?",
                    "A RATHER ANOMALOUS ICE CREAM?",
                ]
            },

            wrong: [
                "THIS IS NOT WHAT I ORDERED.",
                "'You got its order wrong..'",
                "UNBELIEVABLE. THE FLAVOR IS RIGHT THERE? HOW DID YOU CHOOSE WRONG.",
                "STUPID."
            ],
            right: [
                "THANK YOU. I WILL SELL THIS TO SOMEONE.",
                "DELICIOUS! DON'T ASK HOW I EAT THIS.",
                "'...How does it eat ice cream?'"
            ]

        },
        {
            name: "Whale",
            image: "whale.png",
            orders: [3],
            greeting: [
                "'Its wails shake the whole truck. Theres only one ice cream it wants. "
            ],
            orderdialogue: {
                3:[
                    "A rather fishy one.'"
                ],
            },
            wrong: [
                "'Its wails grows stronger. I think its warning me.'",
                "'A  clicking noise can be heard thats loud enough to demolish your ear drums.' ",
                "'It stares at you silently with its large eyes, before leaving and flying away.'"
            ],
            right: [
                "'Its wails become softer. It seems satisfied. It flies away into the sky.'",
                "'The whale lets out a peaceful sound before flying away.'"
            ]
        }
    ];
    
    //For all of the random used in this js, it involves random using math (which is already provided by js, so no need to import)  which gives random numbers between 0 and 1. This includes decimals which isn't good, it might output something like 0.145 or some other nonsense. Math.floor rounds the number to the nearest integer removing those decimals. We like this! array.length measures the size of your array. For example customer1 has a whole bunch of different dialogues. Random will allow so the dialogue will be different MOST of the time. the function below this text, randomChoice is versatile and can be used for all of the dialogue options. That being when the customer greets you, asks for a preference, or even when you get the order wrong or right.

    function randomChoice(array) {
        return array[Math.floor(Math.random() * array.length)];
    }
    // randomCustomerDelay() creates a random waiting time before another customer appears.
    // Math.random() * 4001 creates a random decimal between 0 and 4000. (remember that .floor removes those decimals)
    // + 4000 shifts the range upward, making the final delay between 4000 and 8000 milliseconds.
    // Whenever something asks for a number from randomCustomerDelay() it returns a number at or between 4-8. This means customers arrive randomly every 4–8 seconds. I actually have no idea if  javascript is read from top to bottom. I just assumed it does, so to be safe I put this and a lot of other stuff at the top before it is used.
    function randomCustomerDelay() {
        return Math.floor(Math.random() * 4001) + 4000;
    }
    //spawnCustomer spawns a customer for the player to interact with, something to note at the beginning is that it asks whether an customer is currently on the screen or if the game has concluded it will return. What is return? return means that, when triggered, whatever is going in in this block it gets ejected/turns off instantly. That means that whatever is under the return in this block will not occur. If a customer isn't there and the game hasn't ended yet then this function will follow through. Like the previous explanation for random, it requests a random number/id from the list of customers at the top of this script//


    function spawnCustomer() {
        //*If there is currently a customer in front of me **OR** the game has ended already, then do not spawn a customer*
        if (customerActive || gameEnded) return;
    // Math.random() * customers.length generates a random number based on how many customers exist in the customers array. (As of now there is 5)
    // This gives a random position (index) inside the customer array. Also I can use randomChoice from earlier here, but this isn't technically a choice so I just made another random here. If I were to use randomChoice it would be something like 
    // currentCustomer = randomChoice(customers);
    // So should I change it? Yeah. Will I? No.
        let randomIndex = Math.floor(
            Math.random() * customers.length
        );
    // This takes the customer located at the randomly selected index (1-5) and assigns it to currentCustomer.
    // This also means that whenever we access currentCustomer image, dialogue, etc. It will be for that specific customer.
        currentCustomer = customers[randomIndex];
    //CustomerActive is now true, so when the game wants to spawn a customer when a customer is already here, its just not gonna do that (explained above). If you scroll to the bottom youll see that the game is just gonna keep spawning customers at a random time, so long as the game hasn't ended.
        customerActive = true;
        //Gets a random favorite flavor from a customer (1-4) Theres a list showing what flavor is what based on the assigned number. This is later used to check whether what you clicked on is the customers' favorite flavor.
        currentCustomer.favoriteFlavor = randomChoice(
            currentCustomer.orders
        );
    //This shows the customers png
    //.attr() is a jQuery thing that changes or retrieves an HTML attribute. Here, we change the image element's src attribute to the image belonging to the current customer. This allows each customer to display their own image.
        $("#customer-image").attr("src", currentCustomer.image);
    //Shows the customer fade in 0.5 seconds (measured in miliseconds)
    //The .stop(true, true) are two booleans. The first one is to remove any upcoming animations. The second is to instantly finish any current animations. Just below that is the fadein animation so nothing overlaps.
        $("#customer")
            .stop(true, true)
            .fadeIn(500);
    // Variable to have a random greeting using the randomChoice I made earlier using the greet. We are changing the greeting variable to any of the ones in the customer array.This makes the customer's opening dialogue different between visits. Notice how all of these variables are declared as let and not const, because we are changing the values constantly.
        let greeting = randomChoice(currentCustomer.greeting);

    // This gets the customer's order dialogue
    // This variable is used to hold the description of the flavor that the customer is requesting/their favorite flavor idk. Im like flip flopping between the two
        let orderDescription;
    // If the customer is currently asking for a specific order **AND**  is not an array. Array.isArray() just checks whether something is an array. Adding the not (!) means thats its checking if its NOT an array. Pretty sure that the customer's 
    // Our customers use objects with flavor IDs as keys.
    // This lets us retrieve dialogue that matches the specific flavor
    // randomly selected as favoriteFlavor.
        if (currentCustomer.orderdialogue && !Array.isArray(currentCustomer.orderdialogue)) {
    // Accesses the dialogue associated with the customer's selected flavor.
    // For example, if favoriteFlavor is 2, it accesses orderdialogue[2].
    // randomChoice() then picks one of the available descriptions.
            orderDescription = randomChoice(
                currentCustomer.orderdialogue[currentCustomer.favoriteFlavor]
        );

    }

        else {
    // This is just sort of a safety net, its when the dialogue wasn't as random. It was when the customers' orderDialogue was an array instead of an object organized with an ID.
    // I left it here cuz it doesn't do anything I think, the game works right now.
        orderDescription = randomChoice(
            currentCustomer.orderdialogue
        );
    }

        // Shows the greeting and order together. "I want a" + "Vanilla Ice Cream"
        $("#dialogue").text(
            greeting + orderDescription
);
    }


function endGame() {

    gameEnded = true;
    customerActive = false;

    currentCustomer = null;

    $("#customer").stop(true, true).fadeOut(500);

}
// This function is winGame() is called when the player reaches the required number of correct orders. Right now it is 12 and is adjustable with the MAX_CORRECT_ORDERS at the top.
function winGame() {
// Runs the endGame function, removing any customers by fading them out (just realized that you dont see the fadeout because of the alert)
    endGame();

    $("#dialogue").text("SHIFT DONE");

    alert("Congrats you beat the game.");

}

function loseGame() {

    endGame();

    $("#dialogue").text("SHIFT ABORTED");

    alert("You lose, you did not win the game.");

}

    function removeCustomer() {

        if (gameEnded) return;

        $("#customer")
            .fadeOut(500);
    // No customer at the truck, now we want a customer at the truck.
        customerActive = false;
    // Null here clears the previous customer from the currentCustomer variable. It also just means nothing
        currentCustomer = null;

        $("#dialogue").text("Waiting for next customer..");
   // setTimeout() delays the execution of a function. I use this to delay the next thing so you have time to read the dialogue. Here its syaing if the game hasnt ended then let a customer come to the truck (takes 4-8 seconds for them to come) 
        setTimeout(function() {

            if (!gameEnded) {
                spawnCustomer();
            }

        }, randomCustomerDelay());

    }
    // clicking on the flavor from html runs this function.
    $(".flavor").on("click", function() {
    //You cannot run this function if the game has ended.
        if (gameEnded) return;
    //Just says if the customer isn't active, the game changes the dialogue box in html saying hey man there aren't any customers then jumps out of the click function so nothing else runs.
        if (!customerActive) {

            $("#dialogue").text("No customers in sight");

            return;
        }
    // .attr() retrieves the data-flavor attribute from the clicked button (this).
    // Number() converts the retrieved value from text into a number. Thats because the number from html is a string.
        let selectedFlavor = Number(
            $(this).attr("data-flavor")
        );
    //If the flavor you just clicked on is the Customer's favorite flavor, than add +1 to the satisfied customer.
        if (selectedFlavor === currentCustomer.favoriteFlavor) {
        //++ is just a fancy way at saying score + 1.
            score++;
        // gets a random reaction from the current Customer's right dialogue. Then we display that reaction right after.
            let reaction = randomChoice(
                currentCustomer.right);

            $("#dialogue").text(reaction);

        }
    //Anything that isn't the right order is wrong, so the wrong order count increases and now the reaction takes from the pool of wrong dialogue.
        else {

            wrongOrders++;
            let reaction = randomChoice(currentCustomer.wrong);
            $("#dialogue").text(reaction);

        }
    // Score id from html, changes the number based on the current score
        $("#score").text(score);

        // do you win or do you dont

        if (score >= MAX_CORRECT_ORDERS) {
            winGame();
            return;
        }

        if (wrongOrders >= MAX_WRONG_ORDERS) {
            loseGame();
            return;
        }
        //After you get the order wrong or right and they say something, then they leave.
        customerActive = false;

        setTimeout(function() {

            if (!gameEnded) {
                removeCustomer();
            }

        }, 4000);

    });
//This plays only once and its when you load the website, I gave it 10 seconds to spawn your first customer so you have time to read the dialogue for what your supposed to do.
setTimeout(function() {

    if (!gameEnded) {
        spawnCustomer();
    }

}, 10000);

});

  