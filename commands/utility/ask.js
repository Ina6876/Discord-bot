/*const {SlashCommandBuilder} = require ("discord.js");
const AIfunc=require("./ai.js");


const ChatGPTcmd= new SlashCommandBuilder();
ChatGPTcmd.setName("ask");
ChatGPTcmd.setDescription("Sends a question to ChatGPT");
ChatGPTcmd.addStringOption(
    function (option){
     option.setName("input");
     option.setDescription("write your message here");
     option.setRequired(true);
    }
)


module.exports ={
data : ChatGPTcmd,

async execute (interactionobj){
const UserInput=interactionobj.options.getString('input');
try {
await interactionobj.reply(await AIfunc(UserInput));
}
catch (error){
    console.error(error);
    console.log("\n Smth went wrong w the GPT API call");
    //should prob add a text for user as well at some point
    //but i need to see if it replied yet so i might have to follow upgrade
    //should make smth to check if i am outa tokens
}
},

}*/