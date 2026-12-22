import { createHmac } from "node:crypto";

const WORDS = [
  "apple","arrow","badge","baker","bamboo","banjo","basket","beach",
  "beacon","berry","bicycle","blanket","bloom","bottle","breeze","bridge",
  "bubble","bucket","butter","button","cabin","cactus","camel","candle",
  "canoe","canyon","carpet","carrot","castle","cherry","chess","circle",
  "cloud","clover","cocoa","comet","copper","coral","cotton","crayon",
  "cricket","crystal","daisy","desert","diamond","dolphin","dragon","dream",
  "eagle","echo","elbow","ember","engine","falcon","feather","fern",
  "fiddle","flame","flute","forest","fossil","fountain","garden","garlic",
  "ginger","glacier","globe","goose","grape","guitar","hammer","harbor",
  "hazel","helmet","honey","horizon","island","ivory","jacket","jelly",
  "jungle","kettle","kitten","ladder","lantern","lemon","lilac","lizard",
  "lotus","magnet","mango","maple","marble","meadow","melon","mirror",
  "monkey","moon","mountain","muffin","napkin","nectar","needle","noodle",
  "ocean","olive","orange","orbit","otter","owl","paddle","panda",
  "paper","parrot","peach","pebble","pencil","pepper","piano","pickle",
  "pillow","pine","planet","plum","pocket","pony","poppy","potato",
  "puzzle","quartz","quill","rabbit","radar","rainbow","raven","ribbon",
  "river","robin","rocket","rose","ruby","saddle","salmon","sandal",
  "saturn","scarf","shadow","shell","silver","sketch","sky","sleigh",
  "snail","snow","sparrow","spider","spoon","spring","squash","star",
  "stone","storm","sugar","summer","sunset","swan","table","tablet",
  "tango","teapot","thunder","tiger","timber","toast","tomato","topaz",
  "tower","train","tulip","tunnel","turtle","umbrella","valley","velvet",
  "violet","violin","volcano","wagon","walnut","water","whale","wheat",
  "whistle","willow","window","winter","wizard","wolf","yogurt","zebra",
  "acorn","anchor","antler","apron","autumn","bagel","balloon","barrel",
  "bison","blossom","boulder","bramble","brick","brook","cable","canal",
  "cedar","chalk","chimney","cider","cinnamon","cobalt","compass","cookie",
  "cradle","daffodil","denim","dune","emerald","fable","firefly","flannel",
  "galaxy","gecko","glove","granite","hamster","harvest","hedge","iceberg",
  "jasmine","kayak","koala","lagoon","lemur","linen","llama","lobster",
  "meteor","nutmeg","oyster","pumpkin","quiver","sequoia","tundra","walrus",
];

// Turns a date into its ISO week label, like "2026-W52".
function isoWeek(date: Date): string {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const day = d.getUTCDay() || 7;          // Monday = 1 ... Sunday = 7
  d.setUTCDate(d.getUTCDate() + 4 - day);  // jump to this week's Thursday
  const year = d.getUTCFullYear();
  const jan1 = new Date(Date.UTC(year, 0, 1));
  const week = Math.ceil(((d.getTime() - jan1.getTime()) / 86400000 + 1) / 7);
  return `${year}-W${String(week).padStart(2, "0")}`;
}

// Secret + week label in, three words out.
function weeklyPassword(secret: string, week: string): string {
  const bytes = createHmac("sha256", secret).update(week).digest();
  return [WORDS[bytes[0]], WORDS[bytes[1]], WORDS[bytes[2]]].join("-");
}

const secret = "practice-change-me";
const today = new Date();
const lastWeekDate = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);

console.log("This week:", isoWeek(today), weeklyPassword(secret, isoWeek(today)));
console.log("Last week:", isoWeek(lastWeekDate), weeklyPassword(secret, isoWeek(lastWeekDate)));
