const {SlashCommandBuilder} = require ("discord.js");
const fs = require ("node:fs");

const txt = fs.readFileSync("./counter.json", "utf8");
const counter = JSON.parse(txt);

const countercmd = new SlashCommandBuilder();
countercmd.setName("counter");
countercmd.setDescription("Counts how many times the command has been called");

module.exports = {
 data : countercmd,
 async execute (interactionobj){
     counter.count++;
     fs.writeFileSync("./counter.json", JSON.stringify(counter));
     await interactionobj.reply (`This command was called ${counter.count} times`);
 }

}