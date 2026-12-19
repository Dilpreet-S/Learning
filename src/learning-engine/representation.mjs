// Original learning models. These are semantic illustrations, not memory dumps.
export const REPRESENTATION_SCENES=[
 {title:"Before the scanner",text:"Imagine counting five groceries without numerals. Make one mark per item. A mark represents an object, but it is not the object.",kind:"tally"},
 {title:"Why group objects?",text:"Twenty-three marks are awkward. Bundle ten at a time. Two bundles and three loose objects become 23.",kind:"decimal"},
 {title:"What if we group in twos?",text:"Five objects become two pairs and one leftover. Combine the two pairs into one group of four. Keep grouping by two.",kind:"group"},
 {title:"A position has a value",text:"From right to left, each place holds groups twice as large: one, two, four, eight. A 1 means use that group; a 0 means none.",kind:"place"},
 {title:"Counting and carrying",text:"After using the available digit 1, adding one makes a pair. Carry it into the next position, just as 9 + 1 carries in decimal.",kind:"carry"},
 {title:"Why possibilities double",text:"Each new position can be 0 or 1. Every old pattern now has two versions. This is why n bits give 2 to the power n possible patterns.",kind:"patterns"},
 {title:"From switches to bits",text:"Digital circuits distinguish two ranges of signals, interpreted as 0 and 1. A bit is one binary digit. A switch is a helpful model, not a literal description of every circuit.",kind:"signal"},
 {title:"Why eight bits?",text:"Five or seven bits work too. ASCII historically used seven; the 1964 IBM System/360 helped establish the eight-bit byte. 16, 32 and 64 bits are common widths, not mathematical necessities.",kind:"width"},
 {title:"How a symbol gets a number",text:"A checkout message contains the character '3'. Computers need a shared agreement to encode it. ASCII assigns the character '3' code 51; this is not the numeric value three.",kind:"encoding"},
 {title:"Characters are not always one byte",text:"Unicode assigns code points to characters. UTF-8 translates code points into byte sequences. ASCII characters use the same single byte in UTF-8, but other characters can need more.",kind:"unicode"},
 {title:"Back to Python",text:"The price arrived as text: '3' and '5'. Python treats quoted values as strings. Addition joins two strings but adds two integers. Convert valid numeric text before adding.",kind:"python"},
 {title:"A signed value needs a convention",text:"The same four bits can mean different numbers. Unsigned 1111 means 15. In four-bit two's complement, the left position contributes −8 instead of +8, so 1111 means −1. Python integers are not restricted to four bits.",kind:"signed"},
 {title:"Python integers can grow",text:"An unsigned byte holds 0 through 255. Python int can represent 256 and much larger integers; it is limited by available resources rather than an eight-bit storage width.",kind:"bigint"},
 {title:"When a decimal becomes approximate",text:"Many finite decimal fractions have repeating binary representations. A float stores an approximation. That is why 0.1 + 0.2 may not equal 0.3 exactly. Integer cents avoid this particular rounding issue.",kind:"float"},
 {title:"An identifier is not a quantity",text:"Product code '003' must retain its leading zeros. Converting it to int produces 3, losing the original formatting. Use a string for labels and an integer for a numeric quantity.",kind:"identifier"},
 {title:"Escape sequences and types",text:"A backslash followed by n inside an ordinary string literal represents a newline. A raw string preserves those characters. type describes the object; repr shows a representation that exposes invisible characters.",kind:"escape"}
];
export function representationBits(value,width){
 if(!Number.isInteger(width)||width<1||width>8||!Number.isInteger(value)||value<0||value>=2**width)throw Error("Invalid unsigned bit illustration");
 return Array.from({length:width},(_,i)=>({weight:2**(width-1-i),bit:Math.floor(value/2**(width-1-i))%2}));
}
export function representationEncoding(char){
 if(!Array.from(char).length||Array.from(char).length!==1)throw Error("Choose one code point");
 const point=char.codePointAt(0);
 if(point>=0xd800&&point<=0xdfff)throw Error("Invalid Unicode scalar");
 return {point,hex:"U+"+point.toString(16).toUpperCase().padStart(4,"0"),bytes:Array.from(new TextEncoder().encode(char))};
}
export function representationPython(a,b,mode){
 if(![a,b].every(n=>Number.isInteger(n)&&n>=0&&n<=9)||!["number","text","convert"].includes(mode))throw Error("Invalid representation example");
 const code=mode==="number"?"print("+a+" + "+b+")":mode==="text"?"print('"+a+"' + '"+b+"')":"print(int('"+a+"') + int('"+b+"'))";
 return {code,output:mode==="text"?String(a)+String(b):String(a+b),type:mode==="text"?"str":"int"};
}

export function representationSigned(value){
 if(!Number.isInteger(value)||value<0||value>15)throw Error("Invalid four-bit value");
 return {unsigned:value,signed:value>=8?value-16:value,bits:value.toString(2).padStart(4,"0")};
}
export function representationPrecision(mode){
 if(!["float","cents","decimal"].includes(mode))throw Error("Invalid precision mode");
 if(mode==="float")return {code:"print(0.1 + 0.2)\nprint(0.1 + 0.2 == 0.3)",output:"0.30000000000000004\nFalse"};
 if(mode==="cents")return {code:"print(10 + 20)\nprint(10 + 20 == 30)",output:"30\nTrue"};
 return {code:"from decimal import Decimal\nprint(Decimal('0.1') + Decimal('0.2'))\nprint(Decimal('0.1') + Decimal('0.2') == Decimal('0.3'))",output:"0.3\nTrue"};
}

// The platform encoder is authoritative. Split its output into RFC 3629
// markers and payload for the diagram; do not implement a second codec.
export function representationUtf8(char){
 if(typeof char!=="string")throw Error("Enter one Unicode code point.");
 const m=representationEncoding(char);
 const firstPrefix=[0,1,3,4,5][m.bytes.length];
 const rows=m.bytes.map((byte,i)=>{
  const bits=byte.toString(2).padStart(8,"0"),width=i===0?firstPrefix:2;
  return {bits,prefix:bits.slice(0,width),payload:bits.slice(width),hex:byte.toString(16).toUpperCase().padStart(2,"0")};
 });
 return {...m,rows,code:"text = chr("+m.point+")\nprint(f'U+{ord(text):04X}')\nprint(len(text))\nencoded = text.encode('utf-8')\nprint(len(encoded))\nprint(encoded.hex(' ').upper())"};
}

export function representationSignedWeights(value){
 const m=representationSigned(value);
 const bits=representationBits(value,4);
 const signed=bits.map(({bit,weight},i)=>({bit,weight:i===0?-weight:weight}));
 const expression=places=>places.filter(x=>x.bit).map(x=>x.weight).join(" + ").replaceAll("+ -","− ").replace(/^-/,"−")||"0";
 return {...m,unsignedExpression:expression(bits),signedExpression:expression(signed)};
}
