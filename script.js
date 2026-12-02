const counter = document.getElementById("counter");
const button = document.getElementById("mainButton");
const shop1 = document.getElementById("shop1");
const shop2 = document.getElementById("shop2");
const shop3 = document.getElementById("shop3");
const shop4 = document.getElementById("shop4");
const shop5 = document.getElementById("shop5");
const shop6 = document.getElementById("shop6");
const shop7 = document.getElementById("shop7");
const shop8 = document.getElementById("shop8");
const shop9 = document.getElementById("shop9");
const shop10 = document.getElementById("shop10");
const shop11 = document.getElementById("shop11");
const shop12 = document.getElementById("shop12");
const shop13 = document.getElementById("shop13");
const shop14 = document.getElementById("shop14");
const shop15 = document.getElementById("shop15");
const test = document.getElementById("test");
const sell = document.getElementById("sell");
const upgradeButton = document.getElementById("upgradeButton");
const map = document.getElementById("map");
const depth1 = document.getElementById("depth1");
const depth2 = document.getElementById("depth2");
const depth3 = document.getElementById("depth3");
const depth4 = document.getElementById("depth4");
const depth5 = document.getElementById("depth5");
const depthCost = document.getElementById("depthCost");
const mineArt = document.getElementById("mineArt");
const upgradeTable = document.getElementById("upgradeTable");
const upg1 = document.getElementById("upg1");
const upg2 = document.getElementById("upg2");
const upg3 = document.getElementById("upg3");
const upg4 = document.getElementById("upg4");
const upg5 = document.getElementById("upg5");
const upg6 = document.getElementById("upg6");
const upg7 = document.getElementById("upg7");
const upg8 = document.getElementById("upg8");
const upg9 = document.getElementById("upg9");
const upg10 = document.getElementById("upg10");
const upg11 = document.getElementById("upg11");
const upg12 = document.getElementById("upg12");
const upg13 = document.getElementById("upg13");
const upg14 = document.getElementById("upg14");
const upg15 = document.getElementById("upg15");
const upradeButton = document.getElementById("upgradeButton");
let shovelCount = 0;
let gloveCount = 0;
let backpackCount = 0;
let minerCount = 0;
let dogCount = 0;
let pickaxeCount = 0;
let helmetCount = 0;
let wheelbarrowCount = 0;
let excavatorCount = 0;
let catCount = 0;
let drillCount = 0;
let maskCount = 0;
let truckCount = 0;
let drillCarCount = 0;
let kittenCount = 0;
let money = 0;
let shop1Color = true;
let shop2Color = true;
let shop3Color = true;
let shop4Color = true;
let shop5Color = true;
let shop6Color = true;
let shop7Color = true;
let shop8Color = true;
let shop9Color = true;
let shop10Color = true;
let shop11Color = true;
let shop12Color = true;
let shop13Color = true;
let shop14Color = true;
let shop15Color = true;
let mineLevel = 0
let newOre = 0;
let autoMine = 0;
let autoMineSave = 0;
let petBoost = 1;
let depth = 1;
let depth1Cost = 0;
let depth2Cost = 10000;
let depth3Cost = 75000;
let depth4Cost = 100000;
let depth5Cost = 1000000;
let isMine = false;
let isUpgradesOut = false;

//inventory variables
const inventory = document.getElementById("inventory");
const slots = document.getElementById("slots");
let isInventoryOut = false;
let inventoryCount = 0;
let inventorySpace = 40;
const dirt = document.getElementById("dirt");
let dirtCount = 0;
const stone = document.getElementById("stone");
let stoneCount = 0;
const iron = document.getElementById("iron");
let ironCount = 0;
const quartz = document.getElementById("quartz");
let quartzCount = 0;
const coal = document.getElementById("coal");
let coalCount = 0;
const copper = document.getElementById("copper");
let copperCount = 0;
const gold = document.getElementById("gold");
let goldCount = 0;
const emerald = document.getElementById("emerald");
let emeraldCount = 0;
const diamond = document.getElementById("diamond");
let diamondCount = 0;
const metite = document.getElementById("metite");
let metiteCount = 0;
        
//sell
sell.addEventListener("mouseenter", function() {
    sell.style.backgroundColor = "#282524";
});
sell.addEventListener("mouseout", function() {
    sell.style.backgroundColor = "#3a3634";
});
sell.addEventListener("click", function() {
    let sum = 0;
    sum += (dirtCount/2);
    dirtCount = 0;
    dirt.innerHTML = dirtCount;
    sum += stoneCount;
    stoneCount = 0;
    stone.innerHTML = stoneCount;
    sum += (ironCount * 2);
    ironCount = 0;
    iron.innerHTML = ironCount;
    sum += (quartzCount * 3);
    quartzCount = 0;
    quartz.innerHTML = quartzCount;
    sum += (coalCount * 5);
    coalCount = 0;
    coal.innerHTML = coalCount;
    sum += (copperCount/2);
    copperCount = 0;
    copper.innerHTML = copperCount;
    sum += goldCount;
    goldCount = 0;
    gold.innerHTML = goldCount;
    sum += (emeraldCount * 2);
    emeraldCount = 0;
    emerald.innerHTML = emeraldCount;
    sum += (diamondCount * 3);
    diamondCount = 0;
    diamond.innerHTML = diamondCount;
    sum += (metiteCount * 5);
    metiteCount = 0;
    metite.innerHTML = metiteCount;
    money += sum;
    sum = 0;
    inventoryCount = 0;
    document.getElementById("space").innerHTML=inventoryCount + "/" + inventorySpace
    counter.innerHTML = "<bold>" + "$" + Math.floor(money) + "</bold>";
});

//button
button.addEventListener("click", function() {
    if (inventoryCount < inventorySpace) {
        button.style.width = "12vw";
        button.style.height = "12vw";
        button.style.left = "44vw";
        button.style.top = "44vh";
        button.style.fontSize = "3vw";
        mineArt.src = "Art/mineClickArt.png";
        isMine = true;
        setTimeout(resize, 100);
        newOre += (1 + (shovelCount/2) + (pickaxeCount * 5) + (drillCount * 20)) * (1 + (gloveCount/10) + (pickaxeCount/2) + (maskCount * 3))
        for (Math.floor(newOre); newOre >= 1; newOre -= 1) {
            if (inventoryCount >= inventorySpace) {
                newOre = 0;
            } else {
                mine(mineLevel,depth);
            };
        }
        document.getElementById("space").innerHTML = inventoryCount + "/" + inventorySpace;
    } else {
        inventory.style.background = "#810000";
        document.getElementById("space").style.background = "#810000";
        setTimeout(inventoryReset, 500)
    }
});
function inventoryReset() {
    inventory.style.background = "#3a3634";
    document.getElementById("space").style.background = "#3a3634";
};
button.addEventListener("mouseover", function() {
    if (!isMine) {
        button.style.backgroundColor = "#282524";
        mineArt.src = "Art/mineHoveredArt.png";
    };
});
button.addEventListener("mouseout", function() {
    if (!isMine) {
        button.style.backgroundColor = "#3a3634";
        mineArt.src = "Art/mineNotClickedArt.png";
    };
});
function resize() {
    button.style.width = "14vw";
    button.style.height = "14vw";
    button.style.left = "43vw";
    button.style.top = "43vh";
    button.style.fontSize = "3.75vw";
    mineArt.src = "Art/mineHoveredArt.png";
    isMine = false;
}

//inventory
function mine(tool, depth) {
    if (depth === 1) {
        if (tool === 1) {
            let randomOre = Math.floor(Math.random() * 10);
            if (randomOre === 9) {
                quartzCount++;
                quartz.innerHTML = quartzCount;
            } else if (randomOre === 8) {
                ironCount++;
                iron.innerHTML = ironCount;
            } else if (randomOre > 4) {
                stoneCount++;
                stone.innerHTML = stoneCount;
            } else {
                dirtCount++;
                dirt.innerHTML = dirtCount;
            }
            inventoryCount++;
        } else if (tool === 2) {
            let randomOre = Math.floor(Math.random() * 10);
            if (randomOre < 4) {
                dirtCount++;
                dirt.innerHTML = dirtCount;
            } else if (randomOre < 6) {
                stoneCount++;
                stone.innerHTML = stoneCount;
            } else if (randomOre < 8) {
                ironCount++;
                iron.innerHTML = ironCount;
            } else {
                quartzCount++;
                quartz.innerHTML = quartzCount;
            }
            inventoryCount++;
        } else if (tool === 3) {
            let randomOre = Math.floor(Math.random() * 10);
            if (randomOre < 2) {
                dirtCount++;
                dirt.innerHTML = dirtCount;
            } else if (randomOre < 4) {
                stoneCount++;
                stone.innerHTML = stoneCount;
            } else if (randomOre < 7) {
                ironCount++;
                iron.innerHTML = ironCount;
            } else if (randomOre < 9) {
                quartzCount++;
                quartz.innerHTML = quartzCount;
            } else {
                coalCount++
                coal.innerHTML = coalCount;
            }
            inventoryCount++;
        } else {
            let randomOre = Math.floor(Math.random() * 10);
            if (randomOre < 5) {
                dirtCount++;
                dirt.innerHTML = dirtCount;
            } else {
                stoneCount++;
                stone.innerHTML = stoneCount;
            }
            inventoryCount++;
        };
    } else if (depth === 2) {
        if (tool === 1) {
            let randomOre = Math.floor(Math.random() * 10);
            if (randomOre < 4) {
                dirtCount++;
                dirt.innerHTML = dirtCount;
            } else if (randomOre < 6) {
                stoneCount++;
                stone.innerHTML = stoneCount;
            } else if (randomOre < 8) {
                ironCount++;
                iron.innerHTML = ironCount;
            } else {
                quartzCount++;
                quartz.innerHTML = quartzCount;
            }
            inventoryCount++;
        } else if (tool === 2) {
            let randomOre = Math.floor(Math.random() * 10);
            if (randomOre < 2) {
                dirtCount++;
                dirt.innerHTML = dirtCount;
            } else if (randomOre < 4) {
                stoneCount++;
                stone.innerHTML = stoneCount;
            } else if (randomOre < 7) {
                ironCount++;
                iron.innerHTML = ironCount;
            } else if (randomOre < 9) {
                quartzCount++;
                quartz.innerHTML = quartzCount;
            } else {
                coalCount++
                coal.innerHTML = coalCount;
            }
            inventoryCount++;
        } else if (tool === 3) {
            let randomOre = Math.floor(Math.random() * 10);
            if (randomOre < 1) {
                stoneCount++;
                stone.innerHTML = stoneCount;
            } else if (randomOre < 4) {
                ironCount++;
                iron.innerHTML = ironCount;
            } else if (randomOre < 7) {
                quartzCount++;
                quartz.innerHTML = quartzCount;
            } else if (randomOre < 9) {
                coalCount++;
                coal.innerHTML = coalCount;
            } else {
                copperCount++
                copper.innerHTML = copperCount;
            }
            inventoryCount++;
        } else {
            let randomOre = Math.floor(Math.random() * 10);
            if (randomOre === 9) {
                quartzCount++;
                quartz.innerHTML = quartzCount;
            } else if (randomOre === 8) {
                ironCount++;
                iron.innerHTML = ironCount;
            } else if (randomOre > 4) {
                stoneCount++;
                stone.innerHTML = stoneCount;
            } else {
                dirtCount++;
                dirt.innerHTML = dirtCount;
            }
            inventoryCount++;
        };
    } else if (depth === 3) {
        if (tool === 1) {
            let randomOre = Math.floor(Math.random() * 10);
            if (randomOre < 2) {
                dirtCount++;
                dirt.innerHTML = dirtCount;
            } else if (randomOre < 4) {
                stoneCount++;
                stone.innerHTML = stoneCount;
            } else if (randomOre < 7) {
                ironCount++;
                iron.innerHTML = ironCount;
            } else if (randomOre < 9) {
                quartzCount++;
                quartz.innerHTML = quartzCount;
            } else {
                coalCount++
                coal.innerHTML = coalCount;
            }
            inventoryCount++;
        } else if (tool === 2) {
            let randomOre = Math.floor(Math.random() * 10);
            if (randomOre < 1) {
                stoneCount++;
                stone.innerHTML = stoneCount;
            } else if (randomOre < 4) {
                ironCount++;
                iron.innerHTML = ironCount;
            } else if (randomOre < 7) {
                quartzCount++;
                quartz.innerHTML = quartzCount;
            } else if (randomOre < 9) {
                coalCount++;
                coal.innerHTML = coalCount;
            } else {
                copperCount++
                copper.innerHTML = copperCount;
            }
            inventoryCount++;
        } else if (tool === 3) {
            let randomOre = Math.floor(Math.random() * 10);
            if (randomOre < 2) {
                ironCount++;
                iron.innerHTML = ironCount;
            } else if (randomOre < 4) {
                quartzCount++;
                quartz.innerHTML = quartzCount;
            } else if (randomOre < 7) {
                coalCount++;
                coal.innerHTML = coalCount;
            } else if (randomOre < 9) {
                copperCount++;
                copper.innerHTML = copperCount;
            } else {
                goldCount++
                gold.innerHTML = goldCount;
            }
            inventoryCount++;
        } else {
            let randomOre = Math.floor(Math.random() * 10);
            if (randomOre < 4) {
                dirtCount++;
                dirt.innerHTML = dirtCount;
            } else if (randomOre < 6) {
                stoneCount++;
                stone.innerHTML = stoneCount;
            } else if (randomOre < 8) {
                ironCount++;
                iron.innerHTML = ironCount;
            } else {
                quartzCount++;
                quartz.innerHTML = quartzCount;
            }
            inventoryCount++;
        };
    } else if (depth === 4) {
        if (tool === 1) {
            let randomOre = Math.floor(Math.random() * 10);
            if (randomOre < 1) {
                stoneCount++;
                stone.innerHTML = stoneCount;
            } else if (randomOre < 4) {
                ironCount++;
                iron.innerHTML = ironCount;
            } else if (randomOre < 7) {
                quartzCount++;
                quartz.innerHTML = quartzCount;
            } else if (randomOre < 9) {
                coalCount++;
                coal.innerHTML = coalCount;
            } else {
                copperCount++
                copper.innerHTML = copperCount;
            }
            inventoryCount++;
        } else if (tool === 2) {
            let randomOre = Math.floor(Math.random() * 10);
            if (randomOre < 2) {
                ironCount++;
                iron.innerHTML = ironCount;
            } else if (randomOre < 4) {
                quartzCount++;
                quartz.innerHTML = quartzCount;
            } else if (randomOre < 7) {
                coalCount++;
                coal.innerHTML = coalCount;
            } else if (randomOre < 9) {
                copperCount++;
                copper.innerHTML = copperCount;
            } else {
                goldCount++
                gold.innerHTML = goldCount;
            }
            inventoryCount++;
        } else if (tool === 3) {
            let randomOre = Math.floor(Math.random() * 10);
            if (randomOre < 4) {
                coalCount++;
                coal.innerHTML = coalCount;
            } else if (randomOre < 7) {
                copperCount++;
                copper.innerHTML = copperCount;
            } else if (randomOre <= 8) {
                goldCount++;
                gold.innerHTML = goldCount;
            } else {
                emeraldCount++;
                emerald.innerHTML = emeraldCount;
            }
            inventoryCount++
        } else {
            let randomOre = Math.floor(Math.random() * 10);
            if (randomOre < 2) {
                dirtCount++;
                dirt.innerHTML = dirtCount;
            } else if (randomOre < 4) {
                stoneCount++;
                stone.innerHTML = stoneCount;
            } else if (randomOre < 7) {
                ironCount++;
                iron.innerHTML = ironCount;
            } else if (randomOre < 9) {
                quartzCount++;
                quartz.innerHTML = quartzCount;
            } else {
                coalCount++
                coal.innerHTML = coalCount;
            }
            inventoryCount++;
    };
    } else if (depth === 5) {
        if (tool === 1) {
            let randomOre = Math.floor(Math.random() * 10);
            if (randomOre < 2) {
                ironCount++;
                iron.innerHTML = ironCount;
            } else if (randomOre < 4) {
                quartzCount++;
                quartz.innerHTML = quartzCount;
            } else if (randomOre < 7) {
                coalCount++;
                coal.innerHTML = coalCount;
            } else if (randomOre < 9) {
                copperCount++;
                copper.innerHTML = copperCount;
            } else {
                goldCount++
                gold.innerHTML = goldCount;
            }
            inventoryCount++
        } else if (tool === 2) {
            let randomOre = Math.floor(Math.random() * 10);
            if (randomOre < 4) {
                coalCount++;
                coal.innerHTML = coalCount;
            } else if (randomOre < 7) {
                copperCount++;
                copper.innerHTML = copperCount;
            } else if (randomOre <= 8) {
                goldCount++;
                gold.innerHTML = goldCount;
            } else {
                emeraldCount++;
                emerald.innerHTML = emeraldCount;
            }
            inventoryCount++
        } else if (tool === 3) {
            let randomOre = Math.floor(Math.random() * 10);
            if (randomOre < 3) {
                coalCount++;
                coal.innerHTML = coalCount;
            } else if (randomOre < 5) {
                copperCount++;
                copper.innerHTML = copperCount;
            } else if (randomOre < 7) {
                goldCount++;
                gold.innerHTML = goldCount;
            } else if (randomOre < 9) {
                emeraldCount++;
                emerald.innerHTML = emeraldCount;
            } else {
                diamondCount++
                diamond.innerHTML = diamondCount;
            }
            inventoryCount++
        } else {
            let randomOre = Math.floor(Math.random() * 10);
            if (randomOre < 1) {
                stoneCount++;
                stone.innerHTML = stoneCount;
            } else if (randomOre < 4) {
                ironCount++;
                iron.innerHTML = ironCount;
            } else if (randomOre < 7) {
                quartzCount++;
                quartz.innerHTML = quartzCount;
            } else if (randomOre < 9) {
                coalCount++;
                coal.innerHTML = coalCount;
            } else {
                copperCount++
                copper.innerHTML = copperCount;
            }
            inventoryCount++;
        };
    };
};
inventory.addEventListener("mouseover", function() {
    inventory.style.backgroundColor = "#282524";
});
inventory.addEventListener("mouseout", function() {
    inventory.style.backgroundColor = "#3a3634";
});
inventory.addEventListener("click", function() {
    if (isInventoryOut) {
        slots.style.visibility = "hidden";
        inventory.style.top = "88vh";
        document.getElementById("space").style.top = "88vh"
        isInventoryOut = false;
        if (isUpgradesOut) {
            upgradeButton.style.top = "66vh";
            upgradeTable.style.top = "78vh";
        } else {
            upgradeButton.style.top = "88vh";
            upgradeTable.style.top = "100vh";
        }
    } else {
        slots.style.visibility = "visible";
        inventory.style.top = "66vh";
        document.getElementById("space").style.top = "66vh"
        isInventoryOut = true;
        if (isUpgradesOut) {
            upgradeButton.style.top = "44vh";
            upgradeTable.style.top = "56vh";
        } else {
            upgradeButton.style.top = "66vh";
            upgradeTable.style.top = "78vh";
        }
    }
});
        
//shovels
shop1.addEventListener("mouseover", function() {
    if (shop1Color) {
        shop1.style.backgroundColor = "#282524";
    }
});
shop1.addEventListener("mouseout", function() {
    if (shop1Color) {
        shop1.style.backgroundColor = "#3a3634";
    }
});
shop1.addEventListener("click", function() {
    if (money >= 50) {
        money -= 50;
        shovelCount++;
        counter.innerHTML = "<bold>" + "$" + Math.floor(money) + "</bold>";
        document.getElementById("shovelCount").innerHTML = shovelCount;
        if (mineLevel < 1) {
            mineLevel = 1;
        };
    } else {
        shop1.style.backgroundColor = "#810000";
        shop1Color = false;
        setTimeout(shop1fail, 500)
    }
});
function shop1fail() {
    shop1.style.backgroundColor = "#3a3634";
    shop1Color = true;
}

//gloves
shop2.addEventListener("mouseover", function() {
    if (shop2Color) {
        shop2.style.backgroundColor = "#282524";
    }
});
shop2.addEventListener("mouseout", function() {
    if (shop2Color) {
        shop2.style.backgroundColor = "#3a3634";
    }
});
shop2.addEventListener("click", function() {
    if (money >= 200) {
        money -= 200;
        gloveCount++;
        counter.innerHTML = "<bold>" + "$" + Math.floor(money) + "</bold>";
        document.getElementById("gloveCount").innerHTML = gloveCount;
    } else {
        shop2.style.backgroundColor = "#810000";
        shop2Color = false;
        setTimeout(shop2fail, 500)
    }
});
function shop2fail() {
    shop2.style.backgroundColor = "#3a3634";
    shop2Color = true;
}

//backpacks
shop3.addEventListener("mouseover", function() {
    if (shop3Color) {
        shop3.style.backgroundColor = "#282524";
    }
});
shop3.addEventListener("mouseout", function() {
    if (shop3Color) {
        shop3.style.backgroundColor = "#3a3634";
    }
});
shop3.addEventListener("click", function() {
    if (money >= 500) {
        money -= 500;
        backpackCount++;
        counter.innerHTML = "<bold>" + "$" + Math.floor(money) + "</bold>";
        document.getElementById("backpackCount").innerHTML = backpackCount;
        inventorySpace += 5;
        document.getElementById("space").innerHTML = inventoryCount + "/" + inventorySpace;
    } else {
        shop3.style.backgroundColor = "#810000";
        shop3Color = false;
        setTimeout(shop3fail, 500)
    }
});
function shop3fail() {
    shop3.style.backgroundColor = "#3a3634";
    shop3Color = true;
}

//miners
shop4.addEventListener("mouseover", function() {
    if (shop4Color) {
        shop4.style.backgroundColor = "#282524";
    }
});
shop4.addEventListener("mouseout", function() {
    if (shop4Color) {
        shop4.style.backgroundColor = "#3a3634";
    }
});
shop4.addEventListener("click", function() {
    if (money >= 1500) {
        money -= 1500;
        minerCount++;
        counter.innerHTML = "<bold>" + "$" + Math.floor(money) + "</bold>";
        document.getElementById("minerCount").innerHTML = minerCount;
        autoMine += 0.5;
    } else {
        shop4.style.backgroundColor = "#810000";
        shop4Color = false;
        setTimeout(shop4fail, 500)
    }
});
function shop4fail() {
    shop4.style.backgroundColor = "#3a3634";
    shop4Color = true;
}

//dogs
shop5.addEventListener("mouseover", function() {
    if (shop5Color) {
        shop5.style.backgroundColor = "#282524";
    }
});
shop5.addEventListener("mouseout", function() {
    if (shop5Color) {
        shop5.style.backgroundColor = "#3a3634";
    }
});
shop5.addEventListener("click", function() {
    if (money >= 5000) {
        money -= 5000;
        dogCount++;
        counter.innerHTML ="$" + Math.floor(money);
        document.getElementById("dogCount").innerHTML = dogCount;
        petBoost += 0.5;
    } else {
        shop5.style.backgroundColor = "#810000";
        shop5Color = false;
        setTimeout(shop5fail, 500)
    }
});
function shop5fail() {
    shop5.style.backgroundColor = "#3a3634";
    shop5Color = true;
}

//pickaxe
shop6.addEventListener("mouseover", function() {
    if (shop6Color) {
        shop6.style.backgroundColor = "#282524";
    }
});
shop6.addEventListener("mouseout", function() {
    if (shop6Color) {
        shop6.style.backgroundColor = "#3a3634";
    }
});
shop6.addEventListener("click", function() {
    if (money >= 10000) {
        money -= 10000;
        pickaxeCount++;
        counter.innerHTML = "<bold>" + "$" + Math.floor(money) + "</bold>";
        document.getElementById("pickaxeCount").innerHTML = pickaxeCount;
        if (mineLevel < 2) {
            mineLevel = 2;
        };
    } else {
        shop6.style.backgroundColor = "#810000";
        shop6Color = false;
        setTimeout(shop6fail, 500)
    }
});
function shop6fail() {
    shop6.style.backgroundColor = "#3a3634";
    shop6Color = true;
}

//helmet
shop7.addEventListener("mouseover", function() {
    if (shop7Color) {
        shop7.style.backgroundColor = "#282524";
    }
});
shop7.addEventListener("mouseout", function() {
    if (shop7Color) {
        shop7.style.backgroundColor = "#3a3634";
    }
});
shop7.addEventListener("click", function() {
    if (money >= 15000) {
        money -= 15000;
        helmetCount++;
        counter.innerHTML = "<bold>" + "$" + Math.floor(money) + "</bold>";
        document.getElementById("helmetCount").innerHTML = helmetCount;
    } else {
        shop7.style.backgroundColor = "#810000";
        shop7Color = false;
        setTimeout(shop7fail, 500)
    }
});
function shop7fail() {
    shop7.style.backgroundColor = "#3a3634";
    shop7Color = true;
}

//wheelbarrow
shop8.addEventListener("mouseover", function() {
    if (shop8Color) {
        shop8.style.backgroundColor = "#282524";
    }
});
shop8.addEventListener("mouseout", function() {
    if (shop8Color) {
        shop8.style.backgroundColor = "#3a3634";
    }
});
shop8.addEventListener("click", function() {
    if (money >= 35000) {
        money -= 35000;
        wheelbarrowCount++;
        counter.innerHTML = "$" + Math.floor(money);
        document.getElementById("wheelbarrowCount").innerHTML = wheelbarrowCount;
        inventorySpace += 30;
        document.getElementById("space").innerHTML = inventoryCount + "/" + inventorySpace;
        test.innerHTML = "working";
    } else {
        shop8.style.backgroundColor = "#810000";
        shop8Color = false;
        setTimeout(shop8fail, 500)
    }
});
function shop8fail() {
    shop8.style.backgroundColor = "#3a3634";
    shop8Color = true;
}

//Excavator
shop9.addEventListener("mouseover", function() {
    if (shop9Color) {
        shop9.style.backgroundColor = "#282524";
    }
});
shop9.addEventListener("mouseout", function() {
    if (shop9Color) {
        shop9.style.backgroundColor = "#3a3634";
    }
});
shop9.addEventListener("click", function() {
    if (money >= 50000) {
        money -= 50000;
        excavatorCount++;
        counter.innerHTML = "<bold>" + "$" + Math.floor(money) + "</bold>";
        document.getElementById("excavatorCount").innerHTML = excavatorCount;
        autoMine += 3;
    } else {
        shop9.style.backgroundColor = "#810000";
        shop9Color = false;
        setTimeout(shop9fail, 500)
    }
});
function shop9fail() {
    shop9.style.backgroundColor = "#3a3634";
    shop9Color = true;
}

//cats
shop10.addEventListener("mouseover", function() {
    if (shop10Color) {
        shop10.style.backgroundColor = "#282524";
    }
});
shop10.addEventListener("mouseout", function() {
    if (shop10Color) {
        shop10.style.backgroundColor = "#3a3634";
    }
});
shop10.addEventListener("click", function() {
    if (money >= 75000) {
        money -= 75000;
        catCount++;
        counter.innerHTML = "<bold>" + "$" + Math.floor(money) + "</bold>";
        document.getElementById("catCount").innerHTML = catCount;
        petBoost += 2;
    } else {
        shop10.style.backgroundColor = "#810000";
        shop10Color = false;
        setTimeout(shop10fail, 500)
    }
});
function shop10fail() {
    shop10.style.backgroundColor = "#3a3634";
    shop10Color = true;
}

//drills
shop11.addEventListener("mouseover", function() {
    if (shop11Color) {
        shop11.style.backgroundColor = "#282524";
    }
});
shop11.addEventListener("mouseout", function() {
    if (shop11Color) {
        shop11.style.backgroundColor = "#3a3634";
    }
});
shop11.addEventListener("click", function() {
    if (money >= 100000) {
        money -= 100000;
        drillCount++;
        counter.innerHTML = "<bold>" + "$" + Math.floor(money) + "</bold>";
        document.getElementById("drillCount").innerHTML = drillCount;
        if (mineLevel < 3) {
            mineLevel = 3;
        };
    } else {
        shop11.style.backgroundColor = "#810000";
        shop11Color = false;
        setTimeout(shop11fail, 500)
    }
});
function shop11fail() {
    shop11.style.backgroundColor = "#3a3634";
    shop11Color = true;
}

//mask
shop12.addEventListener("mouseover", function() {
    if (shop12Color) {
        shop12.style.backgroundColor = "#282524";
    }
});
shop12.addEventListener("mouseout", function() {
    if (shop12Color) {
        shop12.style.backgroundColor = "#3a3634";
    }
});
shop12.addEventListener("click", function() {
    if (money >= 150000) {
        money -= 150000;
        maskCount++;
        counter.innerHTML = "<bold>" + "$" + Math.floor(money) + "</bold>";
        document.getElementById("maskCount").innerHTML = maskCount;
    } else {
        shop12.style.backgroundColor = "#810000";
        shop12Color = false;
        setTimeout(shop12fail, 500)
    }
});
function shop12fail() {
    shop12.style.backgroundColor = "#3a3634";
    shop12Color = true;
}

//trucks
shop13.addEventListener("mouseover", function() {
    if (shop13Color) {
        shop13.style.backgroundColor = "#282524";
    }
});
shop13.addEventListener("mouseout", function() {
    if (shop13Color) {
        shop13.style.backgroundColor = "#3a3634";
    }
});
shop13.addEventListener("click", function() {
    if (money >= 500000) {
        money -= 500000;
        truckCount++;
        counter.innerHTML = "<bold>" + "$" + Math.floor(money) + "</bold>";
        document.getElementById("truckCount").innerHTML = truckCount;
        inventorySpace += 200;
        document.getElementById("space").innerHTML = inventoryCount + "/" + inventorySpace;
    } else {
        shop13.style.backgroundColor = "#810000";
        shop13Color = false;
        setTimeout(shop13fail, 500)
    }
});
function shop13fail() {
    shop13.style.backgroundColor = "#3a3634";
    shop13Color = true;
}

//drill cars
shop14.addEventListener("mouseover", function() {
    if (shop14Color) {
        shop14.style.backgroundColor = "#282524";
    }
});
shop14.addEventListener("mouseout", function() {
    if (shop14Color) {
        shop14.style.backgroundColor = "#3a3634";
    }
});
shop14.addEventListener("click", function() {
    if (money >= 750000) {
        money -= 750000;
        drillCarCount++;
        counter.innerHTML = "<bold>" + "$" + Math.floor(money) + "</bold>";
        document.getElementById("drillCarCount").innerHTML = drillCarCount;
        autoMine += 10;
    } else {
        shop14.style.backgroundColor = "#810000";
        shop14Color = false;
        setTimeout(shop14fail, 500)
    }
});
function shop14fail() {
    shop14.style.backgroundColor = "#3a3634";
    shop14Color = true;
}

//kittens
shop15.addEventListener("mouseover", function() {
    if (shop15Color) {
        shop15.style.backgroundColor = "#282524";
    }
});
shop15.addEventListener("mouseout", function() {
    if (shop15Color) {
        shop15.style.backgroundColor = "#3a3634";
    }
});
shop15.addEventListener("click", function() {
    if (money >= 1000000) {
        money -= 1000000;
        kittenCount++;
        counter.innerHTML = "<bold>" + "$" + Math.floor(money) + "</bold>";
        document.getElementById("kittenCount").innerHTML = kittenCount;
        petBoost += 10;
    } else {
        shop15.style.backgroundColor = "#810000";
        shop15Color = false;
        setTimeout(shop15fail, 500)
    }
});
function shop15fail() {
    shop15.style.backgroundColor = "#3a3634";
    shop15Color = true;
}

//upgrades
upgradeButton.addEventListener("mouseenter", function() {
    upgradeButton.style.backgroundColor = "#282524";
});
upgradeButton.addEventListener("mouseout", function() {
    upgradeButton.style.backgroundColor = "#3a3634";
});
upgradeButton.addEventListener("click", function() {
    if (isInventoryOut) {  
        if (isUpgradesOut) {
            upgradeButton.style.top = "66vh";
            isUpgradesOut = false;
            upgradeTable.style.visibility = "hidden";
            upgradeTable.style.top = "78vh";
        } else {
            upgradeButton.style.top = "44vh";
            isUpgradesOut = true;
            upgradeTable.style.visibility = "visible";
            upgradeTable.style.top = "56vh";
        }
    } else {
        if (isUpgradesOut) {
            upgradeButton.style.top = "88vh";
            isUpgradesOut = false;
            upgradeTable.style.visibility = "hidden";
            upgradeTable.style.top = "100vh";
        } else {
            upgradeButton.style.top = "66vh";
            isUpgradesOut = true;
            upgradeTable.style.visibility = "visible";
            upgradeTable.style.top = "78vh";
        }
    }
});
upg1.addEventListener("mouseenter", function() {
    upg1.style.backgroundColor = "#282524";
    upgradeCost.style.visibility = "visible";
});
upg1.addEventListener("mouseout", function() {
    upg1.style.backgroundColor = "#3a3634";
    upgradeCost.style.visibility = "hidden";
});
upg1.addEventListener("mousemove", (event) => {
    upgradeCost.style.left = event.clientX + "px";
    upgradeCost.style.top = event.clientY + "px";
});
upg2.addEventListener("mouseenter", function() {
    upg2.style.backgroundColor = "#282524";
    upgradeCost.style.visibility = "visible";
});
upg2.addEventListener("mouseout", function() {
    upg2.style.backgroundColor = "#3a3634";
    upgradeCost.style.visibility = "hidden";
});
upg2.addEventListener("mousemove", (event) => {
    upgradeCost.style.left = event.clientX + "px";
    upgradeCost.style.top = event.clientY + "px";
});
upg3.addEventListener("mouseenter", function() {
    upg3.style.backgroundColor = "#282524";
});
upg3.addEventListener("mouseout", function() {
    upg3.style.backgroundColor = "#3a3634";
});
upg4.addEventListener("mouseenter", function() {
    upg4.style.backgroundColor = "#282524";
});
upg4.addEventListener("mouseout", function() {
    upg4.style.backgroundColor = "#3a3634";
});
upg5.addEventListener("mouseenter", function() {
    upg5.style.backgroundColor = "#282524";
});
upg5.addEventListener("mouseout", function() {
    upg5.style.backgroundColor = "#3a3634";
});
upg6.addEventListener("mouseenter", function() {
    upg6.style.backgroundColor = "#282524";
});
upg6.addEventListener("mouseout", function() {
    upg6.style.backgroundColor = "#3a3634";
});
upg7.addEventListener("mouseenter", function() {
    upg7.style.backgroundColor = "#282524";
});
upg7.addEventListener("mouseout", function() {
    upg7.style.backgroundColor = "#3a3634";
});
upg8.addEventListener("mouseenter", function() {
    upg8.style.backgroundColor = "#282524";
});
upg8.addEventListener("mouseout", function() {
    upg8.style.backgroundColor = "#3a3634";
});
upg9.addEventListener("mouseenter", function() {
    upg9.style.backgroundColor = "#282524";
});
upg9.addEventListener("mouseout", function() {
    upg9.style.backgroundColor = "#3a3634";
});
upg10.addEventListener("mouseenter", function() {
    upg10.style.backgroundColor = "#282524";
});
upg10.addEventListener("mouseout", function() {
    upg10.style.backgroundColor = "#3a3634";
});
upg11.addEventListener("mouseenter", function() {
    upg11.style.backgroundColor = "#282524";
});
upg11.addEventListener("mouseout", function() {
    upg11.style.backgroundColor = "#3a3634";
});
upg12.addEventListener("mouseenter", function() {
    upg12.style.backgroundColor = "#282524";
});
upg12.addEventListener("mouseout", function() {
    upg12.style.backgroundColor = "#3a3634";
});
upg13.addEventListener("mouseenter", function() {
    upg13.style.backgroundColor = "#282524";
});
upg13.addEventListener("mouseout", function() {
    upg13.style.backgroundColor = "#3a3634";
});
upg14.addEventListener("mouseenter", function() {
    upg14.style.backgroundColor = "#282524";
});
upg14.addEventListener("mouseout", function() {
    upg14.style.backgroundColor = "#3a3634";
});
upg15.addEventListener("mouseenter", function() {
    upg15.style.backgroundColor = "#282524";
});
upg15.addEventListener("mouseout", function() {
    upg15.style.backgroundColor = "#3a3634";
});

//map
map.addEventListener("mouseenter", function() {
    map.style.backgroundColor = "#282524";
});
map.addEventListener("mouseout", function() {
    map.style.backgroundColor = "#3a3634";
});
map.addEventListener("click", function() {
    document.getElementById("mapArt").style.visibility = "visible";
});

depth1.addEventListener("mouseenter", (event) => {
    depthCost.style.visibility = "visible";
    depthCost.innerHTML = "Owned";
})
depth1.addEventListener("mouseout", function() {
    depthCost.style.visibility = "hidden";
})
depth1.addEventListener("click", function() {
    if (money >= depth1Cost) {
        money -= depth1Cost;
        depth = 1
        document.getElementById("mapArt").style.visibility = "hidden";
    }
});
depth1.addEventListener("mousemove", (e) => {
    depthCost.style.left = e.clientX + "px";
    depthCost.style.top = e.clientY + "px";
});
depth2.addEventListener("mouseenter", function() {
    depthCost.style.visibility = "visible";
    depthCost.innerHTML = "Cost: $" + depth2Cost;
})
depth2.addEventListener("mouseout", function() {
    depthCost.style.visibility = "hidden";
})
depth2.addEventListener("click", function() {
    if (money >= depth2Cost) {
        money -= depth2Cost;
        depth = 2;
        document.getElementById("mapArt").style.visibility = "hidden";
    }
});
depth2.addEventListener("mousemove", (e) => {
    depthCost.style.left = e.clientX + "px";
    depthCost.style.top = e.clientY + "px";
});
depth3.addEventListener("mouseenter", function() {
    depthCost.style.visibility = "visible";
    depthCost.innerHTML = "Cost: $" + depth3Cost;
})
depth3.addEventListener("mouseout", function() {
    depthCost.style.visibility = "hidden";
})
depth3.addEventListener("click", function() {
    if (money >= depth3Cost) {
        money -= depth3Cost;
        depth = 3
        document.getElementById("mapArt").style.visibility = "hidden";
    }
});
depth3.addEventListener("mousemove", (e) => {
    depthCost.style.left = e.clientX + "px";
    depthCost.style.top = e.clientY + "px";
});
depth4.addEventListener("mouseenter", function() {
    depthCost.style.visibility = "visible";
    depthCost.innerHTML = "Cost: $" + depth4Cost;
})
depth4.addEventListener("mousemove", (e) => {
    depthCost.style.left = e.clientX + "px";
    depthCost.style.top = e.clientY + "px";
});
depth4.addEventListener("mouseout", function() {
    depthCost.style.visibility = "hidden";
})
depth4.addEventListener("click", function() {
    if (money >= depth4Cost) {
        money -= depth4Cost;
        depth = 4
        document.getElementById("mapArt").style.visibility = "hidden";
    }
});
depth5.addEventListener("mouseenter", function() {
    depthCost.style.visibility = "visible";
    depthCost.innerHTML = "Cost: $" + depth5Cost;
})
depth5.addEventListener("mouseout", function() {
    depthCost.style.visibility = "hidden";
})
depth5.addEventListener("click", function() {
    if (money >= depth5Cost) {
        money -= depth5Cost;
        depth = 5
        document.getElementById("mapArt").style.visibility = "hidden";
    }
});
depth5.addEventListener("mousemove", (e) => {
    depthCost.style.left = e.clientX + "px";
    depthCost.style.top = e.clientY + "px";
});

//automine
setInterval(autoMining, 1000)
function autoMining() {
    autoMineSave += autoMine * petBoost;
    document.getElementById("ops").innerHTML = "Ore per second: " + (autoMine * petBoost);
    while (Math.floor(autoMineSave) > 0) {
        if (inventorySpace > inventoryCount) {
            mine(1,depth);
            autoMineSave -= 1;
            document.getElementById("space").innerHTML = inventoryCount + "/" + inventorySpace;
        } else {
            autoMineSave = 0;
        }
    };
};

//Admin panel
document.getElementById("adminB").addEventListener("click", function() {
    money += 1000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000;
    counter.innerHTML = "$" + Math.floor(money);
});