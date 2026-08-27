/*const OpenAI=require('openai');

require("dotenv").config();

const client=new OpenAI({
    apiKey : process.env.ChatGPTKey,
});

module.exports = 
async function run (UserInput){
   const response=await client.responses.create({
    model : "gpt-4o-mini",
     input: UserInput,
  });
  return response.output_text;
}


/*to test gpt is working w a single simple test
async function run (){
   const response=await client.responses.create({
    model : "gpt-4o-mini",
     input: "Did it work ?",
  });
  console.log(response.output_text);
}}
  run();*/