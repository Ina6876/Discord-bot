const {SlashCommandBuilder} = require ("discord.js");

const pingcmd= new SlashCommandBuilder();
pingcmd.setName("ping");
pingcmd.setDescription("Replies w Pong");


module.exports ={
data : pingcmd,

async execute (interactionobj){
await interactionobj.reply("Pong");
},

}