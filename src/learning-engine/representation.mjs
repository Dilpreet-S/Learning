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
 {title:"Back to Python",text:"The price arrived as text: '3' and '5'. Python treats quoted values as strings. Addition joins two strings but adds two integers. Convert valid numeric text before adding.",kind:"python"}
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
