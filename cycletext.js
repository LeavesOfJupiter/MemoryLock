const words = ["ḩ̷̱͆e̴̫͌r̷̡̯̭͍̳͊͐.̸̛͈̽̔̓̒h̷͔̍̈́̓͑̏ẗ̵̨̤͎́͐́͐m̷̯̎̆̉͝ļ̷̭̯̣͕͘", "https://service.c1ic.link/Kjwp7n_bank_xss.docm", "GET OUT", "ZS5ociBoU2Ugc2kgSHJlZQ","ŵ̴̜̤̭̭̣̆́͆͂̉̒͗̅̌̏̏̕̕͝͠h̴̢̘̱̤͉̮͈̝̯̀̆͜a̶̹͕͉̿̿̇̃̌̆̔ẗ̵̘̞̞̣͎̦̭̯͖̘̹̯̝̼͉̦̖̜̗̯̰̀̾ ̵̢̢̗͙̭͍̩̣̀̓͐̇͐̔̌͂̑̏̒̂̋̒͑̏̿̎̚̕ȃ̵̡̧̗͚̭̣̻͕̮̲͚͔̗̼͍̰̮̂̃̑͌͘͜r̸̡̪̙͔̠̖̩̻̩̥͋̈́̈́͂̀͒̐͒͗͂̈́̄̀̓͛͊̕͝ͅë̷͇͇́̿̋́̆͗͆̆̊͘ ̷̧̹͓̰̖̞̓̀͌̈́͊̿̅̀̓͒̾̃̚y̶̨̢̨̥̖̖̦͉̦̝̺̤̙̠̻͉͎̑̊̔̀͑̔̉̓̾͌͂̚͘̕ͅô̵̡̫̯͖̭͈͍̣̞̼̈́̀̈́̑̕ų̷̬̼̞͉̳͉̬̖̠̼̬̞̉̉̈́̓̆̓̐̄̇͂͋̇́̕͘͝ ̸̛̛̬̥̲͕̤̤͖͍̰̣͖͔͒̓͗̌̅̌̽̓͗̍̓̐̓̐̈́̈̓͐͠ḑ̵̡̩̰͙̳͔͖͔̮̗̘̝̫͙̯̫̐ǫ̴̥̯͔̙̹͉͗̌i̸̭̜͈̓̑̾̉̏̈́̈́̿͗̕͝n̸̨̛̙̹̩͕̹̄̉͋͝g̶̨̳̮̻̱̪̣͑̆͊̐"];
const el = document.getElementById("cycling-text");
let index = 0;

setInterval(() => {
  index = (index + 1) % words.length;
  const nextWord = words[index];
  
  
  el.textContent = nextWord;
  el.setAttribute("data-text", nextWord);
}, 100); // Changes word every .1 seconds