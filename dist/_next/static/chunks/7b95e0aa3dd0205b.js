(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,642394,750430,e=>{"use strict";function t(e,{includeName:o=!1}={}){if("function"!==e.type&&"event"!==e.type&&"error"!==e.type)throw new A(e.type);return`${e.name}(${r(e.inputs,{includeName:o})})`}function r(e,{includeName:t=!1}={}){return e?e.map(e=>(function(e,{includeName:t}){return e.type.startsWith("tuple")?`(${r(e.components,{includeName:t})})${e.type.slice(5)}`:e.type+(t&&e.name?` ${e.name}`:"")})(e,{includeName:t})).join(t?", ":","):""}e.s(["AbiConstructorNotFoundError",()=>a,"AbiConstructorParamsNotFoundError",()=>s,"AbiDecodingDataSizeTooSmallError",()=>i,"AbiDecodingZeroDataError",()=>l,"AbiEncodingArrayLengthMismatchError",()=>c,"AbiEncodingBytesSizeMismatchError",()=>u,"AbiEncodingLengthMismatchError",()=>p,"AbiErrorInputsNotFoundError",()=>d,"AbiErrorNotFoundError",()=>h,"AbiErrorSignatureNotFoundError",()=>f,"AbiEventNotFoundError",()=>b,"AbiEventSignatureEmptyTopicsError",()=>m,"AbiEventSignatureNotFoundError",()=>y,"AbiFunctionNotFoundError",()=>g,"AbiFunctionOutputsNotFoundError",()=>w,"AbiFunctionSignatureNotFoundError",()=>v,"AbiItemAmbiguityError",()=>k,"BytesSizeMismatchError",()=>x,"DecodeLogDataMismatch",()=>C,"DecodeLogTopicsMismatch",()=>E,"InvalidAbiDecodingTypeError",()=>W,"InvalidAbiEncodingTypeError",()=>I,"InvalidArrayError",()=>P,"InvalidDefinitionTypeError",()=>A,"UnsupportedPackedAbiType",()=>T],642394),e.s(["formatAbiItem",()=>t,"formatAbiParams",()=>r],750430);var o=e.i(197492),n=e.i(795569);class a extends n.BaseError{constructor({docsPath:e}){super("A constructor was not found on the ABI.\nMake sure you are using the correct ABI and that the constructor exists on it.",{docsPath:e,name:"AbiConstructorNotFoundError"})}}class s extends n.BaseError{constructor({docsPath:e}){super("Constructor arguments were provided (`args`), but a constructor parameters (`inputs`) were not found on the ABI.\nMake sure you are using the correct ABI, and that the `inputs` attribute on the constructor exists.",{docsPath:e,name:"AbiConstructorParamsNotFoundError"})}}n.BaseError;class i extends n.BaseError{constructor({data:e,params:t,size:o}){super(`Data size of ${o} bytes is too small for given parameters.`,{metaMessages:[`Params: (${r(t,{includeName:!0})})`,`Data:   ${e} (${o} bytes)`],name:"AbiDecodingDataSizeTooSmallError"}),Object.defineProperty(this,"data",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"params",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"size",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),this.data=e,this.params=t,this.size=o}}class l extends n.BaseError{constructor(){super('Cannot decode zero data ("0x") with ABI parameters.',{name:"AbiDecodingZeroDataError"})}}class c extends n.BaseError{constructor({expectedLength:e,givenLength:t,type:r}){super(`ABI encoding array length mismatch for type ${r}.
Expected length: ${e}
Given length: ${t}`,{name:"AbiEncodingArrayLengthMismatchError"})}}class u extends n.BaseError{constructor({expectedSize:e,value:t}){super(`Size of bytes "${t}" (bytes${(0,o.size)(t)}) does not match expected size (bytes${e}).`,{name:"AbiEncodingBytesSizeMismatchError"})}}class p extends n.BaseError{constructor({expectedLength:e,givenLength:t}){super(`ABI encoding params/values length mismatch.
Expected length (params): ${e}
Given length (values): ${t}`,{name:"AbiEncodingLengthMismatchError"})}}class d extends n.BaseError{constructor(e,{docsPath:t}){super(`Arguments (\`args\`) were provided to "${e}", but "${e}" on the ABI does not contain any parameters (\`inputs\`).
Cannot encode error result without knowing what the parameter types are.
Make sure you are using the correct ABI and that the inputs exist on it.`,{docsPath:t,name:"AbiErrorInputsNotFoundError"})}}class h extends n.BaseError{constructor(e,{docsPath:t}={}){super(`Error ${e?`"${e}" `:""}not found on ABI.
Make sure you are using the correct ABI and that the error exists on it.`,{docsPath:t,name:"AbiErrorNotFoundError"})}}class f extends n.BaseError{constructor(e,{docsPath:t}){super(`Encoded error signature "${e}" not found on ABI.
Make sure you are using the correct ABI and that the error exists on it.
You can look up the decoded signature here: https://4byte.sourcify.dev/?q=${e}.`,{docsPath:t,name:"AbiErrorSignatureNotFoundError"}),Object.defineProperty(this,"signature",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),this.signature=e}}class m extends n.BaseError{constructor({docsPath:e}){super("Cannot extract event signature from empty topics.",{docsPath:e,name:"AbiEventSignatureEmptyTopicsError"})}}class y extends n.BaseError{constructor(e,{docsPath:t}){super(`Encoded event signature "${e}" not found on ABI.
Make sure you are using the correct ABI and that the event exists on it.
You can look up the signature here: https://4byte.sourcify.dev/?q=${e}.`,{docsPath:t,name:"AbiEventSignatureNotFoundError"})}}class b extends n.BaseError{constructor(e,{docsPath:t}={}){super(`Event ${e?`"${e}" `:""}not found on ABI.
Make sure you are using the correct ABI and that the event exists on it.`,{docsPath:t,name:"AbiEventNotFoundError"})}}class g extends n.BaseError{constructor(e,{docsPath:t}={}){super(`Function ${e?`"${e}" `:""}not found on ABI.
Make sure you are using the correct ABI and that the function exists on it.`,{docsPath:t,name:"AbiFunctionNotFoundError"})}}class w extends n.BaseError{constructor(e,{docsPath:t}){super(`Function "${e}" does not contain any \`outputs\` on ABI.
Cannot decode function result without knowing what the parameter types are.
Make sure you are using the correct ABI and that the function exists on it.`,{docsPath:t,name:"AbiFunctionOutputsNotFoundError"})}}class v extends n.BaseError{constructor(e,{docsPath:t}){super(`Encoded function signature "${e}" not found on ABI.
Make sure you are using the correct ABI and that the function exists on it.
You can look up the signature here: https://4byte.sourcify.dev/?q=${e}.`,{docsPath:t,name:"AbiFunctionSignatureNotFoundError"})}}class k extends n.BaseError{constructor(e,r){super("Found ambiguous types in overloaded ABI items.",{metaMessages:[`\`${e.type}\` in \`${t(e.abiItem)}\`, and`,`\`${r.type}\` in \`${t(r.abiItem)}\``,"","These types encode differently and cannot be distinguished at runtime.","Remove one of the ambiguous items in the ABI."],name:"AbiItemAmbiguityError"})}}class x extends n.BaseError{constructor({expectedSize:e,givenSize:t}){super(`Expected bytes${e}, got bytes${t}.`,{name:"BytesSizeMismatchError"})}}class C extends n.BaseError{constructor({abiItem:e,data:t,params:o,size:n}){super(`Data size of ${n} bytes is too small for non-indexed event parameters.`,{metaMessages:[`Params: (${r(o,{includeName:!0})})`,`Data:   ${t} (${n} bytes)`],name:"DecodeLogDataMismatch"}),Object.defineProperty(this,"abiItem",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"data",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"params",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"size",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),this.abiItem=e,this.data=t,this.params=o,this.size=n}}class E extends n.BaseError{constructor({abiItem:e,param:r}){super(`Expected a topic for indexed event parameter${r.name?` "${r.name}"`:""} on event "${t(e,{includeName:!0})}".`,{name:"DecodeLogTopicsMismatch"}),Object.defineProperty(this,"abiItem",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),this.abiItem=e}}class I extends n.BaseError{constructor(e,{docsPath:t}){super(`Type "${e}" is not a valid encoding type.
Please provide a valid ABI type.`,{docsPath:t,name:"InvalidAbiEncodingType"})}}class W extends n.BaseError{constructor(e,{docsPath:t}){super(`Type "${e}" is not a valid decoding type.
Please provide a valid ABI type.`,{docsPath:t,name:"InvalidAbiDecodingType"})}}class P extends n.BaseError{constructor(e){super(`Value "${e}" is not a valid array.`,{name:"InvalidArrayError"})}}class A extends n.BaseError{constructor(e){super(`"${e}" is not a valid definition type.
Valid types: "function", "event", "error"`,{name:"InvalidDefinitionTypeError"})}}class T extends n.BaseError{constructor(e){super(`Type "${e}" is not supported for packed encoding.`,{name:"UnsupportedPackedAbiType"})}}},924811,e=>{"use strict";var t=e.i(612261),r=e.i(482990);function o(e){return(0,r.keccak256)((0,t.toBytes)(e))}e.s(["hashSignature",()=>o])},869382,e=>{"use strict";function t(e,t){let r=e.exec(t);return r?.groups}e.s(["bytesRegex",0,/^bytes([1-9]|1[0-9]|2[0-9]|3[0-2])?$/,"execTyped",()=>t,"integerRegex",0,/^u?int(8|16|24|32|40|48|56|64|72|80|88|96|104|112|120|128|136|144|152|160|168|176|184|192|200|208|216|224|232|240|248|256)?$/,"isTupleRegex",0,/^\(.+?\).*?$/])},874886,641960,814153,892577,e=>{"use strict";var t=e.i(803960),r=e.i(924811),o=e.i(869382);let n=/^tuple(?<array>(\[(\d*)\])*)$/;function a(e){let t="",r=e.length;for(let a=0;a<r;a++)t+=function e(t){let r=t.type;if(n.test(t.type)&&"components"in t){r="(";let a=t.components.length;for(let o=0;o<a;o++)r+=e(t.components[o]),o<a-1&&(r+=", ");let s=(0,o.execTyped)(n,t.type);return r+=`)${s?.array||""}`,e({...t,type:r})}return("indexed"in t&&t.indexed&&(r=`${r} indexed`),t.name)?`${r} ${t.name}`:r}(e[a]),a!==r-1&&(t+=", ");return t}function s(e){return"function"===e.type?`function ${e.name}(${a(e.inputs)})${e.stateMutability&&"nonpayable"!==e.stateMutability?` ${e.stateMutability}`:""}${e.outputs?.length?` returns (${a(e.outputs)})`:""}`:"event"===e.type?`event ${e.name}(${a(e.inputs)})`:"error"===e.type?`error ${e.name}(${a(e.inputs)})`:"constructor"===e.type?`constructor(${a(e.inputs)})${"payable"===e.stateMutability?" payable":""}`:"fallback"===e.type?`fallback() external${"payable"===e.stateMutability?" payable":""}`:"receive() external payable"}e.s(["formatAbiParameters",()=>a],641960),e.s(["formatAbiItem",()=>s],814153);var i=e.i(795569);function l(e){return(0,r.hashSignature)(function(e){let t=!0,r="",o=0,n="",a=!1;for(let s=0;s<e.length;s++){let i=e[s];if(["(",")",","].includes(i)&&(t=!0),"("===i&&o++,")"===i&&o--,t){if(0===o){if(" "===i&&["event","function",""].includes(n))n="";else if(n+=i,")"===i){a=!0;break}continue}if(" "===i){","!==e[s-1]&&","!==r&&",("!==r&&(r="",t=!1);continue}n+=i,r+=i}}if(!a)throw new i.BaseError("Unable to normalize signature.");return n}("string"==typeof e?e:s(e)))}e.s(["toSignatureHash",()=>l],892577),e.s(["toFunctionSelector",0,e=>(0,t.slice)(l(e),0,4)],874886)},512826,654910,e=>{"use strict";var t=e.i(642394),r=e.i(169175),o=e.i(795569),n=e.i(225727),a=e.i(615012),s=e.i(203359),i=e.i(458910),l=e.i(197492),c=e.i(803960),u=e.i(817517);let p=/^(u?int)(8|16|24|32|40|48|56|64|72|80|88|96|104|112|120|128|136|144|152|160|168|176|184|192|200|208|216|224|232|240|248|256)?$/;function d(e,d){if(e.length!==d.length)throw new t.AbiEncodingLengthMismatchError({expectedLength:e.length,givenLength:d.length});let m=h(function({params:e,values:d}){let m=[];for(let y=0;y<e.length;y++)m.push(function e({param:d,value:m}){let y=f(d.type);if(y){let[r,o]=y;return function(r,{length:o,param:n}){let a=null===o;if(!Array.isArray(r))throw new t.InvalidArrayError(r);if(!a&&r.length!==o)throw new t.AbiEncodingArrayLengthMismatchError({expectedLength:o,givenLength:r.length,type:`${n.type}[${o}]`});let i=!1,l=[];for(let t=0;t<r.length;t++){let o=e({param:n,value:r[t]});o.dynamic&&(i=!0),l.push(o)}if(a||i){let e=h(l);if(a){let t=(0,u.numberToHex)(l.length,{size:32});return{dynamic:!0,encoded:l.length>0?(0,s.concat)([t,e]):t}}if(i)return{dynamic:!0,encoded:e}}return{dynamic:!1,encoded:(0,s.concat)(l.map(({encoded:e})=>e))}}(m,{length:r,param:{...d,type:o}})}if("tuple"===d.type)return function(t,{param:r}){let o=!1,n=[];for(let a=0;a<r.components.length;a++){let s=r.components[a],i=Array.isArray(t)?a:s.name,l=e({param:s,value:t[i]});n.push(l),l.dynamic&&(o=!0)}return{dynamic:o,encoded:o?h(n):(0,s.concat)(n.map(({encoded:e})=>e))}}(m,{param:d});if("address"===d.type){var b=m;if(!(0,a.isAddress)(b))throw new r.InvalidAddressError({address:b});return{dynamic:!1,encoded:(0,i.padHex)(b.toLowerCase())}}if("bool"===d.type){var g=m;if("boolean"!=typeof g)throw new o.BaseError(`Invalid boolean value: "${g}" (type: ${typeof g}). Expected: \`true\` or \`false\`.`);return{dynamic:!1,encoded:(0,i.padHex)((0,u.boolToHex)(g))}}if(d.type.startsWith("uint")||d.type.startsWith("int")){let e=d.type.startsWith("int"),[,,t="256"]=p.exec(d.type)??[];return function(e,{signed:t,size:r=256}){if("number"==typeof r){let o=2n**(BigInt(r)-(t?1n:0n))-1n,a=t?-o-1n:0n;if(e>o||e<a)throw new n.IntegerOutOfRangeError({max:o.toString(),min:a.toString(),signed:t,size:r/8,value:e.toString()})}return{dynamic:!1,encoded:(0,u.numberToHex)(e,{size:32,signed:t})}}(m,{signed:e,size:Number(t)})}if(d.type.startsWith("bytes"))return function(e,{param:r}){let[,o]=r.type.split("bytes"),n=(0,l.size)(e);if(!o){let t=e;return n%32!=0&&(t=(0,i.padHex)(t,{dir:"right",size:32*Math.ceil((e.length-2)/2/32)})),{dynamic:!0,encoded:(0,s.concat)([(0,i.padHex)((0,u.numberToHex)(n,{size:32})),t])}}if(n!==Number.parseInt(o,10))throw new t.AbiEncodingBytesSizeMismatchError({expectedSize:Number.parseInt(o,10),value:e});return{dynamic:!1,encoded:(0,i.padHex)(e,{dir:"right"})}}(m,{param:d});if("string"===d.type){var w=m;let e=(0,u.stringToHex)(w),t=Math.ceil((0,l.size)(e)/32),r=[];for(let o=0;o<t;o++)r.push((0,i.padHex)((0,c.slice)(e,32*o,(o+1)*32),{dir:"right"}));return{dynamic:!0,encoded:(0,s.concat)([(0,i.padHex)((0,u.numberToHex)((0,l.size)(e),{size:32})),...r])}}throw new t.InvalidAbiEncodingTypeError(d.type,{docsPath:"/docs/contract/encodeAbiParameters"})}({param:e[y],value:d[y]}));return m}({params:e,values:d}));return 0===m.length?"0x":m}e.s(["arrayRegex",0,/^(.*)\[([0-9]*)\]$/,"bytesRegex",0,/^bytes([1-9]|1[0-9]|2[0-9]|3[0-2])?$/,"integerRegex",0,p],654910);function h(e){let t=0;for(let r=0;r<e.length;r++){let{dynamic:o,encoded:n}=e[r];o?t+=32:t+=(0,l.size)(n)}let r=[],o=[],n=0;for(let a=0;a<e.length;a++){let{dynamic:s,encoded:i}=e[a];s?(r.push((0,u.numberToHex)(t+n,{size:32})),o.push(i),n+=(0,l.size)(i)):r.push(i)}return(0,s.concat)([...r,...o])}function f(e){let t=e.match(/^(.*)\[(\d+)?\]$/);return t?[t[2]?Number(t[2]):null,t[1]]:void 0}e.s(["encodeAbiParameters",()=>d,"getArrayComponents",()=>f],512826)},904915,603029,843569,e=>{"use strict";var t=e.i(203359),r=e.i(512826),o=e.i(642394),n=e.i(874886),a=e.i(750430),s=e.i(994615),i=e.i(615012);let l=e.i(892577).toSignatureHash;function c(e){let t,{abi:r,args:a=[],name:c}=e,u=(0,s.isHex)(c,{strict:!1}),p=r.filter(e=>u?"function"===e.type?(0,n.toFunctionSelector)(e)===c:"event"===e.type&&l(e)===c:"name"in e&&e.name===c);if(0!==p.length){if(1===p.length)return p[0];for(let e of p){if("inputs"in e){if(!a||0===a.length){if(!e.inputs||0===e.inputs.length)return e;continue}if(e.inputs&&0!==e.inputs.length&&e.inputs.length===a.length&&a.every((t,r)=>{let o="inputs"in e&&e.inputs[r];return!!o&&function e(t,r){let o=typeof t,n=r.type;switch(n){case"address":return(0,i.isAddress)(t,{strict:!1});case"bool":return"boolean"===o;case"function":case"string":return"string"===o;default:if("tuple"===n&&"components"in r)return Object.values(r.components).every((r,n)=>"object"===o&&e(Object.values(t)[n],r));if(/^u?int(8|16|24|32|40|48|56|64|72|80|88|96|104|112|120|128|136|144|152|160|168|176|184|192|200|208|216|224|232|240|248|256)?$/.test(n))return"number"===o||"bigint"===o;if(/^bytes([1-9]|1[0-9]|2[0-9]|3[0-2])?$/.test(n))return"string"===o||t instanceof Uint8Array;if(/[a-z]+[1-9]{0,3}(\[[0-9]{0,}\])+$/.test(n))return Array.isArray(t)&&t.every(t=>e(t,{...r,type:n.replace(/(\[[0-9]{0,}\])$/,"")}));return!1}}(t,o)})){if(t&&"inputs"in t&&t.inputs){let r=function e(t,r,o){for(let n in t){let a=t[n],s=r[n];if("tuple"===a.type&&"tuple"===s.type&&"components"in a&&"components"in s)return e(a.components,s.components,o[n]);let l=[a.type,s.type];if(l.includes("address")&&l.includes("bytes20")||(l.includes("address")&&l.includes("string")||l.includes("address")&&l.includes("bytes"))&&(0,i.isAddress)(o[n],{strict:!1}))return l}}(e.inputs,t.inputs,a);if(r)throw new o.AbiItemAmbiguityError({abiItem:e,type:r[0]},{abiItem:t,type:r[1]})}t=e}}}return t||p[0]}}e.s(["toEventSelector",0,l],603029),e.s(["getAbiItem",()=>c],843569);let u="/docs/contract/encodeFunctionData";function p(e){let{args:s}=e,{abi:i,functionName:l}=1===e.abi.length&&e.functionName?.startsWith("0x")?e:function(e){let{abi:t,args:r,functionName:s}=e,i=t[0];if(s){let e=c({abi:t,args:r,name:s});if(!e)throw new o.AbiFunctionNotFoundError(s,{docsPath:u});i=e}if("function"!==i.type)throw new o.AbiFunctionNotFoundError(void 0,{docsPath:u});return{abi:[i],functionName:(0,n.toFunctionSelector)((0,a.formatAbiItem)(i))}}(e),p=i[0],d="inputs"in p&&p.inputs?(0,r.encodeAbiParameters)(p.inputs,s??[]):void 0;return(0,t.concatHex)([l,d??"0x"])}e.s(["encodeFunctionData",()=>p],904915)},755796,549600,e=>{"use strict";var t=e.i(482990),r=e.i(203359),o=e.i(197492),n=e.i(817517);function a(e,a){let s,i;return(0,t.keccak256)((s="string"==typeof e?(0,n.stringToHex)(e):"string"==typeof e.raw?e.raw:(0,n.bytesToHex)(e.raw),i=(0,n.stringToHex)(`\x19Ethereum Signed Message:
${(0,o.size)(s)}`),(0,r.concat)([i,s])),a)}e.s(["hashMessage",()=>a],755796),e.s(["hashTypedData",()=>y],549600);var s=e.i(512826),i=e.i(642394),l=e.i(169175),c=e.i(30384),u=e.i(795569);class p extends u.BaseError{constructor({domain:e}){super(`Invalid domain "${(0,c.stringify)(e)}".`,{metaMessages:["Must be a valid EIP-712 domain."]})}}class d extends u.BaseError{constructor({primaryType:e,types:t}){super(`Invalid primary type \`${e}\` must be one of \`${JSON.stringify(Object.keys(t))}\`.`,{docsPath:"/api/glossary/Errors#typeddatainvalidprimarytypeerror",metaMessages:["Check that the primary type is a key in `types`."]})}}class h extends u.BaseError{constructor({type:e}){super(`Struct type "${e}" is invalid.`,{metaMessages:["Struct type must not be a Solidity type."],name:"InvalidStructTypeError"})}}var f=e.i(615012),m=e.i(654910);function y(e){let{domain:a={},message:s,primaryType:c}=e,u={EIP712Domain:function({domain:e}){return["string"==typeof e?.name&&{name:"name",type:"string"},e?.version&&{name:"version",type:"string"},("number"==typeof e?.chainId||"bigint"==typeof e?.chainId)&&{name:"chainId",type:"uint256"},e?.verifyingContract&&{name:"verifyingContract",type:"address"},e?.salt&&{name:"salt",type:"bytes32"}].filter(Boolean)}({domain:a}),...e.types};!function(e){let{domain:t,message:r,primaryType:a,types:s}=e,c=(e,t)=>{for(let r of e){let{name:e,type:a}=r,u=t[e],p=a.match(m.integerRegex);if(p&&("number"==typeof u||"bigint"==typeof u)){let[e,t,r]=p;(0,n.numberToHex)(u,{signed:"int"===t,size:Number.parseInt(r,10)/8})}if("address"===a&&"string"==typeof u&&!(0,f.isAddress)(u))throw new l.InvalidAddressError({address:u});let d=a.match(m.bytesRegex);if(d){let[e,t]=d;if(t&&(0,o.size)(u)!==Number.parseInt(t,10))throw new i.BytesSizeMismatchError({expectedSize:Number.parseInt(t,10),givenSize:(0,o.size)(u)})}let y=s[a];y&&(function(e){if("address"===e||"bool"===e||"string"===e||e.startsWith("bytes")||e.startsWith("uint")||e.startsWith("int"))throw new h({type:e})}(a),c(y,u))}};if(s.EIP712Domain&&t){if("object"!=typeof t)throw new p({domain:t});c(s.EIP712Domain,t)}if("EIP712Domain"!==a)if(s[a])c(s[a],r);else throw new d({primaryType:a,types:s})}({domain:a,message:s,primaryType:c,types:u});let y=["0x1901"];return a&&y.push(function({domain:e,types:t}){return b({data:e,primaryType:"EIP712Domain",types:t})}({domain:a,types:u})),"EIP712Domain"!==c&&y.push(b({data:s,primaryType:c,types:u})),(0,t.keccak256)((0,r.concat)(y))}function b({data:e,primaryType:r,types:o}){let a=function e({data:r,primaryType:o,types:a}){let i=[{type:"bytes32"}],l=[function({primaryType:e,types:r}){let o=(0,n.toHex)(function({primaryType:e,types:t}){let r="",o=function e({primaryType:t,types:r},o=new Set){let n=t.match(/^\w*/u),a=n?.[0];if(o.has(a)||void 0===r[a])return o;for(let t of(o.add(a),r[a]))e({primaryType:t.type,types:r},o);return o}({primaryType:e,types:t});for(let n of(o.delete(e),[e,...Array.from(o).sort()]))r+=`${n}(${t[n].map(({name:e,type:t})=>`${t} ${e}`).join(",")})`;return r}({primaryType:e,types:r}));return(0,t.keccak256)(o)}({primaryType:o,types:a})];for(let c of a[o]){let[o,u]=function r({types:o,name:a,type:i,value:l}){if(void 0!==o[i])return[{type:"bytes32"},(0,t.keccak256)(e({data:l,primaryType:i,types:o}))];if("bytes"===i)return[{type:"bytes32"},(0,t.keccak256)(l)];if("string"===i)return[{type:"bytes32"},(0,t.keccak256)((0,n.toHex)(l))];if(i.lastIndexOf("]")===i.length-1){let e=i.slice(0,i.lastIndexOf("[")),n=l.map(t=>r({name:a,type:e,types:o,value:t}));return[{type:"bytes32"},(0,t.keccak256)((0,s.encodeAbiParameters)(n.map(([e])=>e),n.map(([,e])=>e)))]}return[{type:i},l]}({types:a,name:c.name,type:c.type,value:r[c.name]});i.push(o),l.push(u)}return(0,s.encodeAbiParameters)(i,l)}({data:e,primaryType:r,types:o});return(0,t.keccak256)(a)}},329132,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"warnOnce",{enumerable:!0,get:function(){return o}});let o=e=>{}},784498,e=>{"use strict";var t=e.i(479847),r=e.i(395830),o=e.i(78459),n=e.i(493931);let a=(0,r.cva)("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",{variants:{variant:{default:"bg-primary text-primary-foreground hover:bg-primary/90",destructive:"bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",outline:"border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",secondary:"bg-secondary text-secondary-foreground hover:bg-secondary/80",ghost:"hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",link:"text-primary underline-offset-4 hover:underline"},size:{default:"h-9 px-4 py-2 has-[>svg]:px-3",xs:"h-6 gap-1 rounded-md px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3",sm:"h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",lg:"h-10 rounded-md px-6 has-[>svg]:px-4",icon:"size-9","icon-xs":"size-6 rounded-md [&_svg:not([class*='size-'])]:size-3","icon-sm":"size-8","icon-lg":"size-10"}},defaultVariants:{variant:"default",size:"default"}});function s({className:e,variant:r="default",size:s="default",asChild:i=!1,...l}){let c=i?o.Slot.Root:"button";return(0,t.jsx)(c,{"data-slot":"button","data-variant":r,"data-size":s,className:(0,n.cn)(a({variant:r,size:s,className:e})),...l})}e.s(["Button",()=>s])},643056,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0});var o={assign:function(){return l},searchParamsToUrlQuery:function(){return a},urlQueryToSearchParams:function(){return i}};for(var n in o)Object.defineProperty(r,n,{enumerable:!0,get:o[n]});function a(e){let t={};for(let[r,o]of e.entries()){let e=t[r];void 0===e?t[r]=o:Array.isArray(e)?e.push(o):t[r]=[e,o]}return t}function s(e){return"string"==typeof e?e:("number"!=typeof e||isNaN(e))&&"boolean"!=typeof e?"":String(e)}function i(e){let t=new URLSearchParams;for(let[r,o]of Object.entries(e))if(Array.isArray(o))for(let e of o)t.append(r,s(e));else t.set(r,s(o));return t}function l(e,...t){for(let r of t){for(let t of r.keys())e.delete(t);for(let[t,o]of r.entries())e.append(t,o)}return e}},320251,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0});var o={formatUrl:function(){return i},formatWithValidation:function(){return c},urlObjectKeys:function(){return l}};for(var n in o)Object.defineProperty(r,n,{enumerable:!0,get:o[n]});let a=e.r(21801)._(e.r(643056)),s=/https?|ftp|gopher|file/;function i(e){let{auth:t,hostname:r}=e,o=e.protocol||"",n=e.pathname||"",i=e.hash||"",l=e.query||"",c=!1;t=t?encodeURIComponent(t).replace(/%3A/i,":")+"@":"",e.host?c=t+e.host:r&&(c=t+(~r.indexOf(":")?`[${r}]`:r),e.port&&(c+=":"+e.port)),l&&"object"==typeof l&&(l=String(a.urlQueryToSearchParams(l)));let u=e.search||l&&`?${l}`||"";return o&&!o.endsWith(":")&&(o+=":"),e.slashes||(!o||s.test(o))&&!1!==c?(c="//"+(c||""),n&&"/"!==n[0]&&(n="/"+n)):c||(c=""),i&&"#"!==i[0]&&(i="#"+i),u&&"?"!==u[0]&&(u="?"+u),n=n.replace(/[?#]/g,encodeURIComponent),u=u.replace("#","%23"),`${o}${c}${n}${u}${i}`}let l=["auth","hash","host","hostname","href","path","pathname","port","protocol","query","search","slashes"];function c(e){return i(e)}},541374,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"useMergedRef",{enumerable:!0,get:function(){return n}});let o=e.r(94866);function n(e,t){let r=(0,o.useRef)(null),n=(0,o.useRef)(null);return(0,o.useCallback)(o=>{if(null===o){let e=r.current;e&&(r.current=null,e());let t=n.current;t&&(n.current=null,t())}else e&&(r.current=a(e,o)),t&&(n.current=a(t,o))},[e,t])}function a(e,t){if("function"!=typeof e)return e.current=t,()=>{e.current=null};{let r=e(t);return"function"==typeof r?r:()=>e(null)}}("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)},374805,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0});var o={DecodeError:function(){return b},MiddlewareNotFoundError:function(){return k},MissingStaticPage:function(){return v},NormalizeError:function(){return g},PageNotFoundError:function(){return w},SP:function(){return m},ST:function(){return y},WEB_VITALS:function(){return a},execOnce:function(){return s},getDisplayName:function(){return p},getLocationOrigin:function(){return c},getURL:function(){return u},isAbsoluteUrl:function(){return l},isResSent:function(){return d},loadGetInitialProps:function(){return f},normalizeRepeatedSlashes:function(){return h},stringifyError:function(){return x}};for(var n in o)Object.defineProperty(r,n,{enumerable:!0,get:o[n]});let a=["CLS","FCP","FID","INP","LCP","TTFB"];function s(e){let t,r=!1;return(...o)=>(r||(r=!0,t=e(...o)),t)}let i=/^[a-zA-Z][a-zA-Z\d+\-.]*?:/,l=e=>i.test(e);function c(){let{protocol:e,hostname:t,port:r}=window.location;return`${e}//${t}${r?":"+r:""}`}function u(){let{href:e}=window.location,t=c();return e.substring(t.length)}function p(e){return"string"==typeof e?e:e.displayName||e.name||"Unknown"}function d(e){return e.finished||e.headersSent}function h(e){let t=e.split("?");return t[0].replace(/\\/g,"/").replace(/\/\/+/g,"/")+(t[1]?`?${t.slice(1).join("?")}`:"")}async function f(e,t){let r=t.res||t.ctx&&t.ctx.res;if(!e.getInitialProps)return t.ctx&&t.Component?{pageProps:await f(t.Component,t.ctx)}:{};let o=await e.getInitialProps(t);if(r&&d(r))return o;if(!o)throw Object.defineProperty(Error(`"${p(e)}.getInitialProps()" should resolve to an object. But found "${o}" instead.`),"__NEXT_ERROR_CODE",{value:"E394",enumerable:!1,configurable:!0});return o}let m="u">typeof performance,y=m&&["mark","measure","getEntriesByName"].every(e=>"function"==typeof performance[e]);class b extends Error{}class g extends Error{}class w extends Error{constructor(e){super(),this.code="ENOENT",this.name="PageNotFoundError",this.message=`Cannot find module for page: ${e}`}}class v extends Error{constructor(e,t){super(),this.message=`Failed to load static file for page: ${e} ${t}`}}class k extends Error{constructor(){super(),this.code="ENOENT",this.message="Cannot find the middleware module"}}function x(e){return JSON.stringify({message:e.message,stack:e.stack})}},108730,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"isLocalURL",{enumerable:!0,get:function(){return a}});let o=e.r(374805),n=e.r(991818);function a(e){if(!(0,o.isAbsoluteUrl)(e))return!0;try{let t=(0,o.getLocationOrigin)(),r=new URL(e,t);return r.origin===t&&(0,n.hasBasePath)(r.pathname)}catch(e){return!1}}},521069,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"errorOnce",{enumerable:!0,get:function(){return o}});let o=e=>{}},40430,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0});var o={default:function(){return b},useLinkStatus:function(){return w}};for(var n in o)Object.defineProperty(r,n,{enumerable:!0,get:o[n]});let a=e.r(21801),s=e.r(479847),i=a._(e.r(94866)),l=e.r(320251),c=e.r(64642),u=e.r(541374),p=e.r(374805),d=e.r(567567);e.r(329132);let h=e.r(460021),f=e.r(108730),m=e.r(371056);function y(e){return"string"==typeof e?e:(0,l.formatUrl)(e)}function b(t){var r;let o,n,a,[l,b]=(0,i.useOptimistic)(h.IDLE_LINK_STATUS),w=(0,i.useRef)(null),{href:v,as:k,children:x,prefetch:C=null,passHref:E,replace:I,shallow:W,scroll:P,onClick:A,onMouseEnter:T,onTouchStart:O,legacyBehavior:j=!1,onNavigate:R,ref:S,unstable_dynamicOnHover:_,...N}=t;o=x,j&&("string"==typeof o||"number"==typeof o)&&(o=(0,s.jsx)("a",{children:o}));let B=i.default.useContext(c.AppRouterContext),M=!1!==C,$=!1!==C?null===(r=C)||"auto"===r?m.FetchStrategy.PPR:m.FetchStrategy.Full:m.FetchStrategy.PPR,{href:D,as:q}=i.default.useMemo(()=>{let e=y(v);return{href:e,as:k?y(k):e}},[v,k]);if(j){if(o?.$$typeof===Symbol.for("react.lazy"))throw Object.defineProperty(Error("`<Link legacyBehavior>` received a direct child that is either a Server Component, or JSX that was loaded with React.lazy(). This is not supported. Either remove legacyBehavior, or make the direct child a Client Component that renders the Link's `<a>` tag."),"__NEXT_ERROR_CODE",{value:"E863",enumerable:!1,configurable:!0});n=i.default.Children.only(o)}let L=j?n&&"object"==typeof n&&n.ref:S,F=i.default.useCallback(e=>(null!==B&&(w.current=(0,h.mountLinkInstance)(e,D,B,$,M,b)),()=>{w.current&&((0,h.unmountLinkForCurrentNavigation)(w.current),w.current=null),(0,h.unmountPrefetchableInstance)(e)}),[M,D,B,$,b]),z={ref:(0,u.useMergedRef)(F,L),onClick(t){j||"function"!=typeof A||A(t),j&&n.props&&"function"==typeof n.props.onClick&&n.props.onClick(t),!B||t.defaultPrevented||function(t,r,o,n,a,s,l){if("u">typeof window){let c,{nodeName:u}=t.currentTarget;if("A"===u.toUpperCase()&&((c=t.currentTarget.getAttribute("target"))&&"_self"!==c||t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||t.nativeEvent&&2===t.nativeEvent.which)||t.currentTarget.hasAttribute("download"))return;if(!(0,f.isLocalURL)(r)){a&&(t.preventDefault(),location.replace(r));return}if(t.preventDefault(),l){let e=!1;if(l({preventDefault:()=>{e=!0}}),e)return}let{dispatchNavigateAction:p}=e.r(10151);i.default.startTransition(()=>{p(o||r,a?"replace":"push",s??!0,n.current)})}}(t,D,q,w,I,P,R)},onMouseEnter(e){j||"function"!=typeof T||T(e),j&&n.props&&"function"==typeof n.props.onMouseEnter&&n.props.onMouseEnter(e),B&&M&&(0,h.onNavigationIntent)(e.currentTarget,!0===_)},onTouchStart:function(e){j||"function"!=typeof O||O(e),j&&n.props&&"function"==typeof n.props.onTouchStart&&n.props.onTouchStart(e),B&&M&&(0,h.onNavigationIntent)(e.currentTarget,!0===_)}};return(0,p.isAbsoluteUrl)(q)?z.href=q:j&&!E&&("a"!==n.type||"href"in n.props)||(z.href=(0,d.addBasePath)(q)),a=j?i.default.cloneElement(n,z):(0,s.jsx)("a",{...N,...z,children:o}),(0,s.jsx)(g.Provider,{value:l,children:a})}e.r(521069);let g=(0,i.createContext)(h.IDLE_LINK_STATUS),w=()=>(0,i.useContext)(g);("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)},712710,493003,e=>{"use strict";function t(e,r,{checkForDefaultPrevented:o=!0}={}){return function(t){if(e?.(t),!1===o||!t.defaultPrevented)return r?.(t)}}"u">typeof window&&window.document&&window.document.createElement,e.s(["composeEventHandlers",()=>t],712710);var r=e.i(94866),o=e.i(686752),n=r[" useId ".trim().toString()]||(()=>void 0),a=0;function s(e){let[t,s]=r.useState(n());return(0,o.useLayoutEffect)(()=>{e||s(e=>e??String(a++))},[e]),e||(t?`radix-${t}`:"")}e.s(["useId",()=>s],493003)},700444,e=>{"use strict";var t=e.i(94866),r=e.i(686752);t[" useEffectEvent ".trim().toString()],t[" useInsertionEffect ".trim().toString()];var o=t[" useInsertionEffect ".trim().toString()]||r.useLayoutEffect;function n({prop:e,defaultProp:r,onChange:n=()=>{},caller:a}){let[s,i,l]=function({defaultProp:e,onChange:r}){let[n,a]=t.useState(e),s=t.useRef(n),i=t.useRef(r);return o(()=>{i.current=r},[r]),t.useEffect(()=>{s.current!==n&&(i.current?.(n),s.current=n)},[n,s]),[n,a,i]}({defaultProp:r,onChange:n}),c=void 0!==e,u=c?e:s;{let r=t.useRef(void 0!==e);t.useEffect(()=>{let e=r.current;if(e!==c){let t=c?"controlled":"uncontrolled";console.warn(`${a} is changing from ${e?"controlled":"uncontrolled"} to ${t}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`)}r.current=c},[c,a])}return[u,t.useCallback(t=>{if(c){let r="function"==typeof t?t(e):t;r!==e&&l.current?.(r)}else i(t)},[c,e,i,l])]}Symbol("RADIX:SYNC_STATE"),e.s(["useControllableState",()=>n],700444)},108626,e=>{"use strict";var t=e.i(94866),r=e.i(329929),o=e.i(686752),n=e=>{var n;let s,i,{present:l,children:c}=e,u=function(e){var r,n;let[s,i]=t.useState(),l=t.useRef(null),c=t.useRef(e),u=t.useRef("none"),[p,d]=(r=e?"mounted":"unmounted",n={mounted:{UNMOUNT:"unmounted",ANIMATION_OUT:"unmountSuspended"},unmountSuspended:{MOUNT:"mounted",ANIMATION_END:"unmounted"},unmounted:{MOUNT:"mounted"}},t.useReducer((e,t)=>n[e][t]??e,r));return t.useEffect(()=>{let e=a(l.current);u.current="mounted"===p?e:"none"},[p]),(0,o.useLayoutEffect)(()=>{let t=l.current,r=c.current;if(r!==e){let o=u.current,n=a(t);e?d("MOUNT"):"none"===n||t?.display==="none"?d("UNMOUNT"):r&&o!==n?d("ANIMATION_OUT"):d("UNMOUNT"),c.current=e}},[e,d]),(0,o.useLayoutEffect)(()=>{if(s){let e,t=s.ownerDocument.defaultView??window,r=r=>{let o=a(l.current).includes(CSS.escape(r.animationName));if(r.target===s&&o&&(d("ANIMATION_END"),!c.current)){let r=s.style.animationFillMode;s.style.animationFillMode="forwards",e=t.setTimeout(()=>{"forwards"===s.style.animationFillMode&&(s.style.animationFillMode=r)})}},o=e=>{e.target===s&&(u.current=a(l.current))};return s.addEventListener("animationstart",o),s.addEventListener("animationcancel",r),s.addEventListener("animationend",r),()=>{t.clearTimeout(e),s.removeEventListener("animationstart",o),s.removeEventListener("animationcancel",r),s.removeEventListener("animationend",r)}}d("ANIMATION_END")},[s,d]),{isPresent:["mounted","unmountSuspended"].includes(p),ref:t.useCallback(e=>{l.current=e?getComputedStyle(e):null,i(e)},[])}}(l),p="function"==typeof c?c({present:u.isPresent}):t.Children.only(c),d=(0,r.useComposedRefs)(u.ref,(n=p,(i=(s=Object.getOwnPropertyDescriptor(n.props,"ref")?.get)&&"isReactWarning"in s&&s.isReactWarning)?n.ref:(i=(s=Object.getOwnPropertyDescriptor(n,"ref")?.get)&&"isReactWarning"in s&&s.isReactWarning)?n.props.ref:n.props.ref||n.ref));return"function"==typeof c||u.isPresent?t.cloneElement(p,{ref:d}):null};function a(e){return e?.animationName||"none"}n.displayName="Presence",e.s(["Presence",()=>n])},791154,e=>{"use strict";var t=e.i(479847),r=e.i(335056),r=r,o=e.i(94866),n=e.i(712710),a=e.i(329929),s=e.i(147520),i=e.i(493003),l=e.i(700444),c=e.i(687576),u=e.i(930673),p=e.i(570901),d=e.i(108626),h=e.i(876313),f=e.i(163812),m=e.i(271112),y=e.i(267413),b=e.i(606268),g="Dialog",[w,v]=(0,s.createContextScope)(g),[k,x]=w(g),C=e=>{let{__scopeDialog:r,children:n,open:a,defaultOpen:s,onOpenChange:c,modal:u=!0}=e,p=o.useRef(null),d=o.useRef(null),[h,f]=(0,l.useControllableState)({prop:a,defaultProp:s??!1,onChange:c,caller:g});return(0,t.jsx)(k,{scope:r,triggerRef:p,contentRef:d,contentId:(0,i.useId)(),titleId:(0,i.useId)(),descriptionId:(0,i.useId)(),open:h,onOpenChange:f,onOpenToggle:o.useCallback(()=>f(e=>!e),[f]),modal:u,children:n})};C.displayName=g;var E="DialogTrigger",I=o.forwardRef((e,r)=>{let{__scopeDialog:o,...s}=e,i=x(E,o),l=(0,a.useComposedRefs)(r,i.triggerRef);return(0,t.jsx)(h.Primitive.button,{type:"button","aria-haspopup":"dialog","aria-expanded":i.open,"aria-controls":i.contentId,"data-state":U(i.open),...s,ref:l,onClick:(0,n.composeEventHandlers)(e.onClick,i.onOpenToggle)})});I.displayName=E;var W="DialogPortal",[P,A]=w(W,{forceMount:void 0}),T=e=>{let{__scopeDialog:r,forceMount:n,children:a,container:s}=e,i=x(W,r);return(0,t.jsx)(P,{scope:r,forceMount:n,children:o.Children.map(a,e=>(0,t.jsx)(d.Presence,{present:n||i.open,children:(0,t.jsx)(p.Portal,{asChild:!0,container:s,children:e})}))})};T.displayName=W;var O="DialogOverlay",j=o.forwardRef((e,r)=>{let o=A(O,e.__scopeDialog),{forceMount:n=o.forceMount,...a}=e,s=x(O,e.__scopeDialog);return s.modal?(0,t.jsx)(d.Presence,{present:n||s.open,children:(0,t.jsx)(S,{...a,ref:r})}):null});j.displayName=O;var R=(0,b.createSlot)("DialogOverlay.RemoveScroll"),S=o.forwardRef((e,r)=>{let{__scopeDialog:o,...n}=e,a=x(O,o);return(0,t.jsx)(m.RemoveScroll,{as:R,allowPinchZoom:!0,shards:[a.contentRef],children:(0,t.jsx)(h.Primitive.div,{"data-state":U(a.open),...n,ref:r,style:{pointerEvents:"auto",...n.style}})})}),_="DialogContent",N=o.forwardRef((e,r)=>{let o=A(_,e.__scopeDialog),{forceMount:n=o.forceMount,...a}=e,s=x(_,e.__scopeDialog);return(0,t.jsx)(d.Presence,{present:n||s.open,children:s.modal?(0,t.jsx)(B,{...a,ref:r}):(0,t.jsx)(M,{...a,ref:r})})});N.displayName=_;var B=o.forwardRef((e,r)=>{let s=x(_,e.__scopeDialog),i=o.useRef(null),l=(0,a.useComposedRefs)(r,s.contentRef,i);return o.useEffect(()=>{let e=i.current;if(e)return(0,y.hideOthers)(e)},[]),(0,t.jsx)($,{...e,ref:l,trapFocus:s.open,disableOutsidePointerEvents:!0,onCloseAutoFocus:(0,n.composeEventHandlers)(e.onCloseAutoFocus,e=>{e.preventDefault(),s.triggerRef.current?.focus()}),onPointerDownOutside:(0,n.composeEventHandlers)(e.onPointerDownOutside,e=>{let t=e.detail.originalEvent,r=0===t.button&&!0===t.ctrlKey;(2===t.button||r)&&e.preventDefault()}),onFocusOutside:(0,n.composeEventHandlers)(e.onFocusOutside,e=>e.preventDefault())})}),M=o.forwardRef((e,r)=>{let n=x(_,e.__scopeDialog),a=o.useRef(!1),s=o.useRef(!1);return(0,t.jsx)($,{...e,ref:r,trapFocus:!1,disableOutsidePointerEvents:!1,onCloseAutoFocus:t=>{e.onCloseAutoFocus?.(t),t.defaultPrevented||(a.current||n.triggerRef.current?.focus(),t.preventDefault()),a.current=!1,s.current=!1},onInteractOutside:t=>{e.onInteractOutside?.(t),t.defaultPrevented||(a.current=!0,"pointerdown"===t.detail.originalEvent.type&&(s.current=!0));let r=t.target;n.triggerRef.current?.contains(r)&&t.preventDefault(),"focusin"===t.detail.originalEvent.type&&s.current&&t.preventDefault()}})}),$=o.forwardRef((e,r)=>{let{__scopeDialog:n,trapFocus:s,onOpenAutoFocus:i,onCloseAutoFocus:l,...p}=e,d=x(_,n),h=o.useRef(null),m=(0,a.useComposedRefs)(r,h);return(0,f.useFocusGuards)(),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(u.FocusScope,{asChild:!0,loop:!0,trapped:s,onMountAutoFocus:i,onUnmountAutoFocus:l,children:(0,t.jsx)(c.DismissableLayer,{role:"dialog",id:d.contentId,"aria-describedby":d.descriptionId,"aria-labelledby":d.titleId,"data-state":U(d.open),...p,ref:m,onDismiss:()=>d.onOpenChange(!1)})}),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(Y,{titleId:d.titleId}),(0,t.jsx)(G,{contentRef:h,descriptionId:d.descriptionId})]})]})}),D="DialogTitle",q=o.forwardRef((e,r)=>{let{__scopeDialog:o,...n}=e,a=x(D,o);return(0,t.jsx)(h.Primitive.h2,{id:a.titleId,...n,ref:r})});q.displayName=D;var L="DialogDescription",F=o.forwardRef((e,r)=>{let{__scopeDialog:o,...n}=e,a=x(L,o);return(0,t.jsx)(h.Primitive.p,{id:a.descriptionId,...n,ref:r})});F.displayName=L;var z="DialogClose",H=o.forwardRef((e,r)=>{let{__scopeDialog:o,...a}=e,s=x(z,o);return(0,t.jsx)(h.Primitive.button,{type:"button",...a,ref:r,onClick:(0,n.composeEventHandlers)(e.onClick,()=>s.onOpenChange(!1))})});function U(e){return e?"open":"closed"}H.displayName=z;var Q="DialogTitleWarning",[K,V]=(0,s.createContext)(Q,{contentName:_,titleName:D,docsSlug:"dialog"}),Y=({titleId:e})=>{let t=V(Q),r=`\`${t.contentName}\` requires a \`${t.titleName}\` for the component to be accessible for screen reader users.

If you want to hide the \`${t.titleName}\`, you can wrap it with our VisuallyHidden component.

For more information, see https://radix-ui.com/primitives/docs/components/${t.docsSlug}`;return o.useEffect(()=>{e&&(document.getElementById(e)||console.error(r))},[r,e]),null},G=({contentRef:e,descriptionId:t})=>{let r=V("DialogDescriptionWarning"),n=`Warning: Missing \`Description\` or \`aria-describedby={undefined}\` for {${r.contentName}}.`;return o.useEffect(()=>{let r=e.current?.getAttribute("aria-describedby");t&&r&&(document.getElementById(t)||console.warn(n))},[n,e,t]),null};e.s(["Close",()=>H,"Content",()=>N,"Description",()=>F,"Dialog",()=>C,"DialogClose",()=>H,"DialogContent",()=>N,"DialogDescription",()=>F,"DialogOverlay",()=>j,"DialogPortal",()=>T,"DialogTitle",()=>q,"DialogTrigger",()=>I,"Overlay",()=>j,"Portal",()=>T,"Root",()=>C,"Title",()=>q,"Trigger",()=>I,"WarningProvider",()=>K,"createDialogScope",()=>v],431386);var Z=e.i(431386),Z=Z,X=e.i(493931);function J({...e}){return(0,t.jsx)(Z.Root,{"data-slot":"sheet",...e})}function ee({...e}){return(0,t.jsx)(Z.Trigger,{"data-slot":"sheet-trigger",...e})}function et({...e}){return(0,t.jsx)(Z.Portal,{"data-slot":"sheet-portal",...e})}function er({className:e,...r}){return(0,t.jsx)(Z.Overlay,{"data-slot":"sheet-overlay",className:(0,X.cn)("data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",e),...r})}function eo({className:e,children:o,side:n="right",showCloseButton:a=!0,...s}){return(0,t.jsxs)(et,{children:[(0,t.jsx)(er,{}),(0,t.jsxs)(Z.Content,{"data-slot":"sheet-content",className:(0,X.cn)("bg-background data-[state=open]:animate-in data-[state=closed]:animate-out fixed z-50 flex flex-col gap-4 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500","right"===n&&"data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right inset-y-0 right-0 h-full w-3/4 border-l sm:max-w-sm","left"===n&&"data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left inset-y-0 left-0 h-full w-3/4 border-r sm:max-w-sm","top"===n&&"data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top inset-x-0 top-0 h-auto border-b","bottom"===n&&"data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom inset-x-0 bottom-0 h-auto border-t",e),...s,children:[o,a&&(0,t.jsxs)(Z.Close,{className:"ring-offset-background focus:ring-ring data-[state=open]:bg-secondary absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none",children:[(0,t.jsx)(r.default,{className:"size-4"}),(0,t.jsx)("span",{className:"sr-only",children:"Close"})]})]})]})}function en({className:e,...r}){return(0,t.jsx)("div",{"data-slot":"sheet-header",className:(0,X.cn)("flex flex-col gap-1.5 p-4",e),...r})}function ea({className:e,...r}){return(0,t.jsx)(Z.Title,{"data-slot":"sheet-title",className:(0,X.cn)("text-foreground font-semibold",e),...r})}e.s(["Sheet",()=>J,"SheetContent",()=>eo,"SheetHeader",()=>en,"SheetTitle",()=>ea,"SheetTrigger",()=>ee],791154)},27811,e=>{"use strict";let t=(0,e.i(921478).default)("users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744",key:"16gr8j"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]]);e.s(["Users",()=>t],27811)},700623,e=>{"use strict";let t=(0,e.i(921478).default)("trophy",[["path",{d:"M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978",key:"1n3hpd"}],["path",{d:"M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978",key:"rfe1zi"}],["path",{d:"M18 9h1.5a1 1 0 0 0 0-5H18",key:"7xy6bh"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z",key:"1mhfuq"}],["path",{d:"M6 9H4.5a1 1 0 0 1 0-5H6",key:"tex48p"}]]);e.s(["Trophy",()=>t],700623)},643506,(e,t,r)=>{"use strict";var o=e.r(94866),n="function"==typeof Object.is?Object.is:function(e,t){return e===t&&(0!==e||1/e==1/t)||e!=e&&t!=t},a=o.useState,s=o.useEffect,i=o.useLayoutEffect,l=o.useDebugValue;function c(e){var t=e.getSnapshot;e=e.value;try{var r=t();return!n(e,r)}catch(e){return!0}}var u="u"<typeof window||void 0===window.document||void 0===window.document.createElement?function(e,t){return t()}:function(e,t){var r=t(),o=a({inst:{value:r,getSnapshot:t}}),n=o[0].inst,u=o[1];return i(function(){n.value=r,n.getSnapshot=t,c(n)&&u({inst:n})},[e,r,t]),s(function(){return c(n)&&u({inst:n}),e(function(){c(n)&&u({inst:n})})},[e]),l(r),r};r.useSyncExternalStore=void 0!==o.useSyncExternalStore?o.useSyncExternalStore:u},225331,(e,t,r)=>{"use strict";t.exports=e.r(643506)},561007,(e,t,r)=>{"use strict";var o=e.r(94866),n=e.r(225331),a="function"==typeof Object.is?Object.is:function(e,t){return e===t&&(0!==e||1/e==1/t)||e!=e&&t!=t},s=n.useSyncExternalStore,i=o.useRef,l=o.useEffect,c=o.useMemo,u=o.useDebugValue;r.useSyncExternalStoreWithSelector=function(e,t,r,o,n){var p=i(null);if(null===p.current){var d={hasValue:!1,value:null};p.current=d}else d=p.current;var h=s(e,(p=c(function(){function e(e){if(!l){if(l=!0,s=e,e=o(e),void 0!==n&&d.hasValue){var t=d.value;if(n(t,e))return i=t}return i=e}if(t=i,a(s,e))return t;var r=o(e);return void 0!==n&&n(t,r)?(s=e,t):(s=e,i=r)}var s,i,l=!1,c=void 0===r?null:r;return[function(){return e(t())},null===c?void 0:function(){return e(c())}]},[t,r,o,n]))[0],p[1]);return l(function(){d.hasValue=!0,d.value=h},[h]),u(h),h}},294741,(e,t,r)=>{"use strict";t.exports=e.r(561007)},511709,681462,165462,900015,440624,e=>{"use strict";function t(e){let t=e.state.current,r=e.state.connections.get(t),o=r?.accounts,n=o?.[0],a=e.chains.find(e=>e.id===r?.chainId),s=e.state.status;switch(s){case"connected":return{address:n,addresses:o,chain:a,chainId:r?.chainId,connector:r?.connector,isConnected:!0,isConnecting:!1,isDisconnected:!1,isReconnecting:!1,status:s};case"reconnecting":return{address:n,addresses:o,chain:a,chainId:r?.chainId,connector:r?.connector,isConnected:!!n,isConnecting:!1,isDisconnected:!1,isReconnecting:!0,status:s};case"connecting":return{address:n,addresses:o,chain:a,chainId:r?.chainId,connector:r?.connector,isConnected:!1,isConnecting:!0,isDisconnected:!1,isReconnecting:!1,status:s};case"disconnected":return{address:void 0,addresses:void 0,chain:void 0,chainId:void 0,connector:void 0,isConnected:!1,isConnecting:!1,isDisconnected:!0,isReconnecting:!1,status:s}}}function r(e,t){if(e===t)return!0;if(e&&t&&"object"==typeof e&&"object"==typeof t){let o,n;if(e.constructor!==t.constructor)return!1;if(Array.isArray(e)&&Array.isArray(t)){if((o=e.length)!==t.length)return!1;for(n=o;0!=n--;)if(!r(e[n],t[n]))return!1;return!0}if("function"==typeof e.valueOf&&e.valueOf!==Object.prototype.valueOf)return e.valueOf()===t.valueOf();if("function"==typeof e.toString&&e.toString!==Object.prototype.toString)return e.toString()===t.toString();let a=Object.keys(e);if((o=a.length)!==Object.keys(t).length)return!1;for(n=o;0!=n--;)if(!Object.hasOwn(t,a[n]))return!1;for(n=o;0!=n--;){let o=a[n];if(o&&!r(e[o],t[o]))return!1}return!0}return e!=e&&t!=t}function o(e,o){let{onChange:n}=o;return e.subscribe(()=>t(e),n,{equalityFn(e,t){let{connector:o,...n}=e,{connector:a,...s}=t;return r(n,s)&&o?.id===a?.id&&o?.uid===a?.uid}})}e.s(["deepEqual",()=>r],681462),e.s(["watchAccount",()=>o],165462);var n=e.i(94866);let a=!1;async function s(e,t={}){let r;if(a)return[];a=!0,e.setState(e=>({...e,status:e.current?"reconnecting":"connecting"}));let o=[];if(t.connectors?.length)for(let r of t.connectors){let t;t="function"==typeof r?e._internal.connectors.setup(r):r,o.push(t)}else o.push(...e.connectors);try{r=await e.storage?.getItem("recentConnectorId")}catch{}let n={};for(let[,t]of e.state.connections)n[t.connector.id]=1;r&&(n[r]=0);let i=Object.keys(n).length>0?[...o].sort((e,t)=>(n[e.id]??10)-(n[t.id]??10)):o,l=!1,c=[],u=[];for(let t of i){let r=await t.getProvider().catch(()=>void 0);if(!r||u.some(e=>e===r)||!await t.isAuthorized())continue;let o=await t.connect({isReconnecting:!0}).catch(()=>null);o&&(t.emitter.off("connect",e._internal.events.connect),t.emitter.on("change",e._internal.events.change),t.emitter.on("disconnect",e._internal.events.disconnect),e.setState(e=>{let r=new Map(l?e.connections:new Map).set(t.uid,{accounts:o.accounts,chainId:o.chainId,connector:t});return{...e,current:l?e.current:t.uid,connections:r}}),c.push({accounts:o.accounts,chainId:o.chainId,connector:t}),u.push(r),l=!0)}return("reconnecting"===e.state.status||"connecting"===e.state.status)&&(l?e.setState(e=>({...e,status:"connected"})):e.setState(e=>({...e,connections:new Map,current:null,status:"disconnected"}))),a=!1,c}function i(e){let{children:t,config:r,initialState:o,reconnectOnMount:a=!0}=e,{onMount:i}=function(e,t){let{initialState:r,reconnectOnMount:o}=t;return r&&!e._internal.store.persist.hasHydrated()&&e.setState({...r,chainId:e.chains.some(e=>e.id===r.chainId)?r.chainId:e.chains[0].id,connections:o?r.connections:new Map,status:o?"reconnecting":"disconnected"}),{async onMount(){e._internal.ssr&&(await e._internal.store.persist.rehydrate(),e._internal.mipd&&e._internal.connectors.setState(t=>{let r=new Set;for(let e of t??[])if(e.rdns)for(let t of Array.isArray(e.rdns)?e.rdns:[e.rdns])r.add(t);let o=[];for(let t of e._internal.mipd?.getProviders()??[]){if(r.has(t.info.rdns))continue;let n=e._internal.connectors.providerDetailToConnector(t),a=e._internal.connectors.setup(n);o.push(a)}return[...t,...o]})),o?s(e):e.storage&&e.setState(e=>({...e,connections:new Map}))}}}(r,{initialState:o,reconnectOnMount:a});r._internal.ssr||i();let l=(0,n.useRef)(!0);return(0,n.useEffect)(()=>{if(l.current&&r._internal.ssr)return i(),()=>{l.current=!1}},[]),t}let l=(0,n.createContext)(void 0);function c(e){let{children:t,config:r}=e;return(0,n.createElement)(i,e,(0,n.createElement)(l.Provider,{value:r},t))}e.s(["WagmiContext",0,l,"WagmiProvider",()=>c],900015);var u=e.i(251750);class p extends u.BaseError{constructor(){super(...arguments),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"WagmiError"})}get docsBaseUrl(){return"https://wagmi.sh/react"}get version(){return"wagmi@2.19.5"}}class d extends p{constructor(){super("`useConfig` must be used within `WagmiProvider`.",{docsPath:"/api/WagmiProvider"}),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"WagmiProviderNotFoundError"})}}function h(e={}){let t=e.config??(0,n.useContext)(l);if(!t)throw new d;return t}e.s(["useConfig",()=>h],440624);var f=e.i(294741);let m=e=>"object"==typeof e&&!Array.isArray(e);function y(e={}){let a=h(e);return function(e,t,o=t,a=r){let s=(0,n.useRef)([]),i=(0,f.useSyncExternalStoreWithSelector)(e,t,o,e=>e,(e,t)=>{if(m(e)&&m(t)&&s.current.length){for(let r of s.current)if(!a(e[r],t[r]))return!1;return!0}return a(e,t)});return(0,n.useMemo)(()=>{if(m(i)){let e={...i},t={};for(let[r,o]of Object.entries(e))t={...t,[r]:{configurable:!1,enumerable:!0,get:()=>(s.current.includes(r)||s.current.push(r),o)}};return Object.defineProperties(e,t),e}return i},[i])}(e=>o(a,{onChange:e}),()=>t(a))}e.s(["useAccount",()=>y],511709)},760538,e=>{"use strict";let t=(0,e.i(921478).default)("plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);e.s(["Plus",()=>t],760538)},128333,e=>{"use strict";var t=e.i(479847),r=e.i(94866),o=e.i(712710),n=e.i(329929),a=e.i(147520),s=e.i(687576),i=e.i(493003),l=e.i(353035),c=e.i(570901),u=e.i(108626),p=e.i(876313),d=e.i(606268),h=e.i(700444),f=e.i(7434),[m,y]=(0,a.createContextScope)("Tooltip",[l.createPopperScope]),b=(0,l.createPopperScope)(),g="TooltipProvider",w="tooltip.open",[v,k]=m(g),x=e=>{let{__scopeTooltip:o,delayDuration:n=700,skipDelayDuration:a=300,disableHoverableContent:s=!1,children:i}=e,l=r.useRef(!0),c=r.useRef(!1),u=r.useRef(0);return r.useEffect(()=>{let e=u.current;return()=>window.clearTimeout(e)},[]),(0,t.jsx)(v,{scope:o,isOpenDelayedRef:l,delayDuration:n,onOpen:r.useCallback(()=>{window.clearTimeout(u.current),l.current=!1},[]),onClose:r.useCallback(()=>{window.clearTimeout(u.current),u.current=window.setTimeout(()=>l.current=!0,a)},[a]),isPointerInTransitRef:c,onPointerInTransitChange:r.useCallback(e=>{c.current=e},[]),disableHoverableContent:s,children:i})};x.displayName=g;var C="Tooltip",[E,I]=m(C),W=e=>{let{__scopeTooltip:o,children:n,open:a,defaultOpen:s,onOpenChange:c,disableHoverableContent:u,delayDuration:p}=e,d=k(C,e.__scopeTooltip),f=b(o),[m,y]=r.useState(null),g=(0,i.useId)(),v=r.useRef(0),x=u??d.disableHoverableContent,I=p??d.delayDuration,W=r.useRef(!1),[P,A]=(0,h.useControllableState)({prop:a,defaultProp:s??!1,onChange:e=>{e?(d.onOpen(),document.dispatchEvent(new CustomEvent(w))):d.onClose(),c?.(e)},caller:C}),T=r.useMemo(()=>P?W.current?"delayed-open":"instant-open":"closed",[P]),O=r.useCallback(()=>{window.clearTimeout(v.current),v.current=0,W.current=!1,A(!0)},[A]),j=r.useCallback(()=>{window.clearTimeout(v.current),v.current=0,A(!1)},[A]),R=r.useCallback(()=>{window.clearTimeout(v.current),v.current=window.setTimeout(()=>{W.current=!0,A(!0),v.current=0},I)},[I,A]);return r.useEffect(()=>()=>{v.current&&(window.clearTimeout(v.current),v.current=0)},[]),(0,t.jsx)(l.Root,{...f,children:(0,t.jsx)(E,{scope:o,contentId:g,open:P,stateAttribute:T,trigger:m,onTriggerChange:y,onTriggerEnter:r.useCallback(()=>{d.isOpenDelayedRef.current?R():O()},[d.isOpenDelayedRef,R,O]),onTriggerLeave:r.useCallback(()=>{x?j():(window.clearTimeout(v.current),v.current=0)},[j,x]),onOpen:O,onClose:j,disableHoverableContent:x,children:n})})};W.displayName=C;var P="TooltipTrigger",A=r.forwardRef((e,a)=>{let{__scopeTooltip:s,...i}=e,c=I(P,s),u=k(P,s),d=b(s),h=r.useRef(null),f=(0,n.useComposedRefs)(a,h,c.onTriggerChange),m=r.useRef(!1),y=r.useRef(!1),g=r.useCallback(()=>m.current=!1,[]);return r.useEffect(()=>()=>document.removeEventListener("pointerup",g),[g]),(0,t.jsx)(l.Anchor,{asChild:!0,...d,children:(0,t.jsx)(p.Primitive.button,{"aria-describedby":c.open?c.contentId:void 0,"data-state":c.stateAttribute,...i,ref:f,onPointerMove:(0,o.composeEventHandlers)(e.onPointerMove,e=>{"touch"!==e.pointerType&&(y.current||u.isPointerInTransitRef.current||(c.onTriggerEnter(),y.current=!0))}),onPointerLeave:(0,o.composeEventHandlers)(e.onPointerLeave,()=>{c.onTriggerLeave(),y.current=!1}),onPointerDown:(0,o.composeEventHandlers)(e.onPointerDown,()=>{c.open&&c.onClose(),m.current=!0,document.addEventListener("pointerup",g,{once:!0})}),onFocus:(0,o.composeEventHandlers)(e.onFocus,()=>{m.current||c.onOpen()}),onBlur:(0,o.composeEventHandlers)(e.onBlur,c.onClose),onClick:(0,o.composeEventHandlers)(e.onClick,c.onClose)})})});A.displayName=P;var T="TooltipPortal",[O,j]=m(T,{forceMount:void 0}),R=e=>{let{__scopeTooltip:r,forceMount:o,children:n,container:a}=e,s=I(T,r);return(0,t.jsx)(O,{scope:r,forceMount:o,children:(0,t.jsx)(u.Presence,{present:o||s.open,children:(0,t.jsx)(c.Portal,{asChild:!0,container:a,children:n})})})};R.displayName=T;var S="TooltipContent",_=r.forwardRef((e,r)=>{let o=j(S,e.__scopeTooltip),{forceMount:n=o.forceMount,side:a="top",...s}=e,i=I(S,e.__scopeTooltip);return(0,t.jsx)(u.Presence,{present:n||i.open,children:i.disableHoverableContent?(0,t.jsx)(D,{side:a,...s,ref:r}):(0,t.jsx)(N,{side:a,...s,ref:r})})}),N=r.forwardRef((e,o)=>{let a=I(S,e.__scopeTooltip),s=k(S,e.__scopeTooltip),i=r.useRef(null),l=(0,n.useComposedRefs)(o,i),[c,u]=r.useState(null),{trigger:p,onClose:d}=a,h=i.current,{onPointerInTransitChange:f}=s,m=r.useCallback(()=>{u(null),f(!1)},[f]),y=r.useCallback((e,t)=>{let r,o=e.currentTarget,n={x:e.clientX,y:e.clientY},a=function(e,t){let r=Math.abs(t.top-e.y),o=Math.abs(t.bottom-e.y),n=Math.abs(t.right-e.x),a=Math.abs(t.left-e.x);switch(Math.min(r,o,n,a)){case a:return"left";case n:return"right";case r:return"top";case o:return"bottom";default:throw Error("unreachable")}}(n,o.getBoundingClientRect());u(((r=[...function(e,t,r=5){let o=[];switch(t){case"top":o.push({x:e.x-r,y:e.y+r},{x:e.x+r,y:e.y+r});break;case"bottom":o.push({x:e.x-r,y:e.y-r},{x:e.x+r,y:e.y-r});break;case"left":o.push({x:e.x+r,y:e.y-r},{x:e.x+r,y:e.y+r});break;case"right":o.push({x:e.x-r,y:e.y-r},{x:e.x-r,y:e.y+r})}return o}(n,a),...function(e){let{top:t,right:r,bottom:o,left:n}=e;return[{x:n,y:t},{x:r,y:t},{x:r,y:o},{x:n,y:o}]}(t.getBoundingClientRect())].slice()).sort((e,t)=>e.x<t.x?-1:e.x>t.x?1:e.y<t.y?-1:1*!!(e.y>t.y)),function(e){if(e.length<=1)return e.slice();let t=[];for(let r=0;r<e.length;r++){let o=e[r];for(;t.length>=2;){let e=t[t.length-1],r=t[t.length-2];if((e.x-r.x)*(o.y-r.y)>=(e.y-r.y)*(o.x-r.x))t.pop();else break}t.push(o)}t.pop();let r=[];for(let t=e.length-1;t>=0;t--){let o=e[t];for(;r.length>=2;){let e=r[r.length-1],t=r[r.length-2];if((e.x-t.x)*(o.y-t.y)>=(e.y-t.y)*(o.x-t.x))r.pop();else break}r.push(o)}return(r.pop(),1===t.length&&1===r.length&&t[0].x===r[0].x&&t[0].y===r[0].y)?t:t.concat(r)}(r))),f(!0)},[f]);return r.useEffect(()=>()=>m(),[m]),r.useEffect(()=>{if(p&&h){let e=e=>y(e,h),t=e=>y(e,p);return p.addEventListener("pointerleave",e),h.addEventListener("pointerleave",t),()=>{p.removeEventListener("pointerleave",e),h.removeEventListener("pointerleave",t)}}},[p,h,y,m]),r.useEffect(()=>{if(c){let e=e=>{let t=e.target,r={x:e.clientX,y:e.clientY},o=p?.contains(t)||h?.contains(t),n=!function(e,t){let{x:r,y:o}=e,n=!1;for(let e=0,a=t.length-1;e<t.length;a=e++){let s=t[e],i=t[a],l=s.x,c=s.y,u=i.x,p=i.y;c>o!=p>o&&r<(u-l)*(o-c)/(p-c)+l&&(n=!n)}return n}(r,c);o?m():n&&(m(),d())};return document.addEventListener("pointermove",e),()=>document.removeEventListener("pointermove",e)}},[p,h,c,d,m]),(0,t.jsx)(D,{...e,ref:l})}),[B,M]=m(C,{isInside:!1}),$=(0,d.createSlottable)("TooltipContent"),D=r.forwardRef((e,o)=>{let{__scopeTooltip:n,children:a,"aria-label":i,onEscapeKeyDown:c,onPointerDownOutside:u,...p}=e,d=I(S,n),h=b(n),{onClose:m}=d;return r.useEffect(()=>(document.addEventListener(w,m),()=>document.removeEventListener(w,m)),[m]),r.useEffect(()=>{if(d.trigger){let e=e=>{let t=e.target;t?.contains(d.trigger)&&m()};return window.addEventListener("scroll",e,{capture:!0}),()=>window.removeEventListener("scroll",e,{capture:!0})}},[d.trigger,m]),(0,t.jsx)(s.DismissableLayer,{asChild:!0,disableOutsidePointerEvents:!1,onEscapeKeyDown:c,onPointerDownOutside:u,onFocusOutside:e=>e.preventDefault(),onDismiss:m,children:(0,t.jsxs)(l.Content,{"data-state":d.stateAttribute,...h,...p,ref:o,style:{...p.style,"--radix-tooltip-content-transform-origin":"var(--radix-popper-transform-origin)","--radix-tooltip-content-available-width":"var(--radix-popper-available-width)","--radix-tooltip-content-available-height":"var(--radix-popper-available-height)","--radix-tooltip-trigger-width":"var(--radix-popper-anchor-width)","--radix-tooltip-trigger-height":"var(--radix-popper-anchor-height)"},children:[(0,t.jsx)($,{children:a}),(0,t.jsx)(B,{scope:n,isInside:!0,children:(0,t.jsx)(f.Root,{id:d.contentId,role:"tooltip",children:i||a})})]})})});_.displayName=S;var q="TooltipArrow",L=r.forwardRef((e,r)=>{let{__scopeTooltip:o,...n}=e,a=b(o);return M(q,o).isInside?null:(0,t.jsx)(l.Arrow,{...a,...n,ref:r})});L.displayName=q,e.s(["Arrow",()=>L,"Content",()=>_,"Portal",()=>R,"Provider",()=>x,"Root",()=>W,"Tooltip",()=>W,"TooltipArrow",()=>L,"TooltipContent",()=>_,"TooltipPortal",()=>R,"TooltipProvider",()=>x,"TooltipTrigger",()=>A,"Trigger",()=>A,"createTooltipScope",()=>y],412649);var F=e.i(412649),F=F,z=e.i(493931);function H({delayDuration:e=0,...r}){return(0,t.jsx)(F.Provider,{"data-slot":"tooltip-provider",delayDuration:e,...r})}function U({...e}){return(0,t.jsx)(F.Root,{"data-slot":"tooltip",...e})}function Q({...e}){return(0,t.jsx)(F.Trigger,{"data-slot":"tooltip-trigger",...e})}function K({className:e,sideOffset:r=0,children:o,...n}){return(0,t.jsx)(F.Portal,{children:(0,t.jsxs)(F.Content,{"data-slot":"tooltip-content",sideOffset:r,className:(0,z.cn)("bg-foreground text-background animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-fit origin-(--radix-tooltip-content-transform-origin) rounded-md px-3 py-1.5 text-xs text-balance",e),...n,children:[o,(0,t.jsx)(F.Arrow,{className:"bg-foreground fill-foreground z-50 size-2.5 translate-y-[calc(-50%_-_2px)] rotate-45 rounded-[2px]"})]})})}e.s(["Tooltip",()=>U,"TooltipContent",()=>K,"TooltipProvider",()=>H,"TooltipTrigger",()=>Q],128333)},873209,e=>{"use strict";var t=`{
  "connect_wallet": {
    "label": "Connect Wallet",
    "wrong_network": {
      "label": "Wrong network"
    }
  },

  "intro": {
    "title": "What is a Wallet?",
    "description": "A wallet is used to send, receive, store, and display digital assets. It's also a new way to log in, without needing to create new accounts and passwords on every website.",
    "digital_asset": {
      "title": "A Home for your Digital Assets",
      "description": "Wallets are used to send, receive, store, and display digital assets like Ethereum and NFTs."
    },
    "login": {
      "title": "A New Way to Log In",
      "description": "Instead of creating new accounts and passwords on every website, just connect your wallet."
    },
    "get": {
      "label": "Get a Wallet"
    },
    "learn_more": {
      "label": "Learn More"
    }
  },

  "sign_in": {
    "label": "Verify your account",
    "description": "To finish connecting, you must sign a message in your wallet to verify that you are the owner of this account.",
    "message": {
      "send": "Sign message",
      "preparing": "Preparing message...",
      "cancel": "Cancel",
      "preparing_error": "Error preparing message, please retry!"
    },
    "signature": {
      "waiting": "Waiting for signature...",
      "verifying": "Verifying signature...",
      "signing_error": "Error signing message, please retry!",
      "verifying_error": "Error verifying signature, please retry!",
      "oops_error": "Oops, something went wrong!"
    }
  },

  "connect": {
    "label": "Connect",
    "title": "Connect a Wallet",
    "new_to_ethereum": {
      "description": "New to Ethereum wallets?",
      "learn_more": {
        "label": "Learn More"
      }
    },
    "learn_more": {
      "label": "Learn more"
    },
    "recent": "Recent",
    "status": {
      "opening": "Opening %{wallet}...",
      "connecting": "Connecting",
      "connect_mobile": "Continue in %{wallet}",
      "not_installed": "%{wallet} is not installed",
      "not_available": "%{wallet} is not available",
      "confirm": "Confirm connection in the extension",
      "confirm_mobile": "Accept connection request in the wallet"
    },
    "secondary_action": {
      "get": {
        "description": "Don't have %{wallet}?",
        "label": "GET"
      },
      "install": {
        "label": "INSTALL"
      },
      "retry": {
        "label": "RETRY"
      }
    },
    "walletconnect": {
      "description": {
        "full": "Need the official WalletConnect modal?",
        "compact": "Need the WalletConnect modal?"
      },
      "open": {
        "label": "OPEN"
      }
    }
  },

  "connect_scan": {
    "title": "Scan with %{wallet}",
    "fallback_title": "Scan with your phone"
  },

  "connector_group": {
    "installed": "Installed",
    "recommended": "Recommended",
    "other": "Other",
    "popular": "Popular",
    "more": "More",
    "others": "Others"
  },

  "get": {
    "title": "Get a Wallet",
    "action": {
      "label": "GET"
    },
    "mobile": {
      "description": "Mobile Wallet"
    },
    "extension": {
      "description": "Browser Extension"
    },
    "mobile_and_extension": {
      "description": "Mobile Wallet and Extension"
    },
    "mobile_and_desktop": {
      "description": "Mobile and Desktop Wallet"
    },
    "looking_for": {
      "title": "Not what you're looking for?",
      "mobile": {
        "description": "Select a wallet on the main screen to get started with a different wallet provider."
      },
      "desktop": {
        "compact_description": "Select a wallet on the main screen to get started with a different wallet provider.",
        "wide_description": "Select a wallet on the left to get started with a different wallet provider."
      }
    }
  },

  "get_options": {
    "title": "Get started with %{wallet}",
    "short_title": "Get %{wallet}",
    "mobile": {
      "title": "%{wallet} for Mobile",
      "description": "Use the mobile wallet to explore the world of Ethereum.",
      "download": {
        "label": "Get the app"
      }
    },
    "extension": {
      "title": "%{wallet} for %{browser}",
      "description": "Access your wallet right from your favorite web browser.",
      "download": {
        "label": "Add to %{browser}"
      }
    },
    "desktop": {
      "title": "%{wallet} for %{platform}",
      "description": "Access your wallet natively from your powerful desktop.",
      "download": {
        "label": "Add to %{platform}"
      }
    }
  },

  "get_mobile": {
    "title": "Install %{wallet}",
    "description": "Scan with your phone to download on iOS or Android",
    "continue": {
      "label": "Continue"
    }
  },

  "get_instructions": {
    "mobile": {
      "connect": {
        "label": "Connect"
      },
      "learn_more": {
        "label": "Learn More"
      }
    },
    "extension": {
      "refresh": {
        "label": "Refresh"
      },
      "learn_more": {
        "label": "Learn More"
      }
    },
    "desktop": {
      "connect": {
        "label": "Connect"
      },
      "learn_more": {
        "label": "Learn More"
      }
    }
  },

  "chains": {
    "title": "Switch Networks",
    "wrong_network": "Wrong network detected, switch or disconnect to continue.",
    "confirm": "Confirm in Wallet",
    "switching_not_supported": "Your wallet does not support switching networks from %{appName}. Try switching networks from within your wallet instead.",
    "switching_not_supported_fallback": "Your wallet does not support switching networks from this app. Try switching networks from within your wallet instead.",
    "disconnect": "Disconnect",
    "connected": "Connected"
  },

  "profile": {
    "disconnect": {
      "label": "Disconnect"
    },
    "copy_address": {
      "label": "Copy Address",
      "copied": "Copied!"
    },
    "explorer": {
      "label": "View more on explorer"
    },
    "transactions": {
      "description": "%{appName} transactions will appear here...",
      "description_fallback": "Your transactions will appear here...",
      "recent": {
        "title": "Recent Transactions"
      },
      "clear": {
        "label": "Clear All"
      }
    }
  },

  "wallet_connectors": {
    "ready": {
      "qr_code": {
        "step1": {
          "description": "Add Ready to your home screen for faster access to your wallet.",
          "title": "Open the Ready app"
        },
        "step2": {
          "description": "Create a wallet and username, or import an existing wallet.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the Scan QR button"
        }
      }
    },

    "berasig": {
      "extension": {
        "step1": {
          "title": "Install the BeraSig extension",
          "description": "We recommend pinning BeraSig to your taskbar for easier access to your wallet."
        },
        "step2": {
          "title": "Create a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "best": {
      "qr_code": {
        "step1": {
          "title": "Open the Best Wallet app",
          "description": "Add Best Wallet to your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap the QR icon and scan",
          "description": "Tap the QR icon on your homescreen, scan the code and confirm the prompt to connect."
        }
      }
    },

    "bifrost": {
      "qr_code": {
        "step1": {
          "description": "We recommend putting Bifrost Wallet on your home screen for quicker access.",
          "title": "Open the Bifrost Wallet app"
        },
        "step2": {
          "description": "Create or import a wallet using your recovery phrase.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the scan button"
        }
      }
    },

    "bitget": {
      "qr_code": {
        "step1": {
          "description": "We recommend putting Bitget Wallet on your home screen for quicker access.",
          "title": "Open the Bitget Wallet app"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the scan button"
        }
      },

      "extension": {
        "step1": {
          "description": "We recommend pinning Bitget Wallet to your taskbar for quicker access to your wallet.",
          "title": "Install the Bitget Wallet extension"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension.",
          "title": "Refresh your browser"
        }
      }
    },

    "bitski": {
      "extension": {
        "step1": {
          "description": "We recommend pinning Bitski to your taskbar for quicker access to your wallet.",
          "title": "Install the Bitski extension"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension.",
          "title": "Refresh your browser"
        }
      }
    },

    "bitverse": {
      "qr_code": {
        "step1": {
          "title": "Open the Bitverse Wallet app",
          "description": "Add Bitverse Wallet to your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap the QR icon and scan",
          "description": "Tap the QR icon on your homescreen, scan the code and confirm the prompt to connect."
        }
      }
    },

    "bloom": {
      "desktop": {
        "step1": {
          "title": "Open the Bloom Wallet app",
          "description": "We recommend putting Bloom Wallet on your home screen for quicker access."
        },
        "step2": {
          "description": "Create or import a wallet using your recovery phrase.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you have a wallet, click on Connect to connect via Bloom. A connection prompt in the app will appear for you to confirm the connection.",
          "title": "Click on Connect"
        }
      }
    },

    "bybit": {
      "qr_code": {
        "step1": {
          "description": "We recommend putting Bybit on your home screen for faster access to your wallet.",
          "title": "Open the Bybit app"
        },
        "step2": {
          "description": "You can easily backup your wallet using our backup feature on your phone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the scan button"
        }
      },

      "extension": {
        "step1": {
          "description": "Click at the top right of your browser and pin Bybit Wallet for easy access.",
          "title": "Install the Bybit Wallet extension"
        },
        "step2": {
          "description": "Create a new wallet or import an existing one.",
          "title": "Create or Import a wallet"
        },
        "step3": {
          "description": "Once you set up Bybit Wallet, click below to refresh the browser and load up the extension.",
          "title": "Refresh your browser"
        }
      }
    },

    "binance": {
      "qr_code": {
        "step1": {
          "description": "We recommend putting Binance on your home screen for faster access to your wallet.",
          "title": "Open the Binance app"
        },
        "step2": {
          "description": "You can easily backup your wallet using our backup feature on your phone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the WalletConnect button"
        }
      },
      "extension": {
        "step1": {
          "title": "Install the Binance Wallet extension",
          "description": "We recommend pinning Binance Wallet to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "coin98": {
      "qr_code": {
        "step1": {
          "description": "We recommend putting Coin98 Wallet on your home screen for faster access to your wallet.",
          "title": "Open the Coin98 Wallet app"
        },
        "step2": {
          "description": "You can easily backup your wallet using our backup feature on your phone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the WalletConnect button"
        }
      },

      "extension": {
        "step1": {
          "description": "Click at the top right of your browser and pin Coin98 Wallet for easy access.",
          "title": "Install the Coin98 Wallet extension"
        },
        "step2": {
          "description": "Create a new wallet or import an existing one.",
          "title": "Create or Import a wallet"
        },
        "step3": {
          "description": "Once you set up Coin98 Wallet, click below to refresh the browser and load up the extension.",
          "title": "Refresh your browser"
        }
      }
    },

    "coinbase": {
      "qr_code": {
        "step1": {
          "description": "We recommend putting Coinbase Wallet on your home screen for quicker access.",
          "title": "Open the Coinbase Wallet app"
        },
        "step2": {
          "description": "You can easily backup your wallet using the cloud backup feature.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the scan button"
        }
      },

      "extension": {
        "step1": {
          "description": "We recommend pinning Coinbase Wallet to your taskbar for quicker access to your wallet.",
          "title": "Install the Coinbase Wallet extension"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension.",
          "title": "Refresh your browser"
        }
      }
    },

    "compass": {
      "extension": {
        "step1": {
          "description": "We recommend pinning Compass Wallet to your taskbar for quicker access to your wallet.",
          "title": "Install the Compass Wallet extension"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension.",
          "title": "Refresh your browser"
        }
      }
    },

    "core": {
      "qr_code": {
        "step1": {
          "description": "We recommend putting Core on your home screen for faster access to your wallet.",
          "title": "Open the Core app"
        },
        "step2": {
          "description": "You can easily backup your wallet using our backup feature on your phone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the WalletConnect button"
        }
      },

      "extension": {
        "step1": {
          "description": "We recommend pinning Core to your taskbar for quicker access to your wallet.",
          "title": "Install the Core extension"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension.",
          "title": "Refresh your browser"
        }
      }
    },

    "fox": {
      "qr_code": {
        "step1": {
          "description": "We recommend putting FoxWallet on your home screen for quicker access.",
          "title": "Open the FoxWallet app"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the scan button"
        }
      }
    },

    "frontier": {
      "qr_code": {
        "step1": {
          "description": "We recommend putting Frontier Wallet on your home screen for quicker access.",
          "title": "Open the Frontier Wallet app"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the scan button"
        }
      },

      "extension": {
        "step1": {
          "description": "We recommend pinning Frontier Wallet to your taskbar for quicker access to your wallet.",
          "title": "Install the Frontier Wallet extension"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension.",
          "title": "Refresh your browser"
        }
      }
    },

    "im_token": {
      "qr_code": {
        "step1": {
          "title": "Open the imToken app",
          "description": "Put imToken app on your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap Scanner Icon in top right corner",
          "description": "Choose New Connection, then scan the QR code and confirm the prompt to connect."
        }
      }
    },

    "iopay": {
      "qr_code": {
        "step1": {
          "description": "We recommend putting ioPay on your home screen for faster access to your wallet.",
          "title": "Open the ioPay app"
        },
        "step2": {
          "description": "You can easily backup your wallet using our backup feature on your phone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the WalletConnect button"
        }
      }
    },

    "kaikas": {
      "extension": {
        "step1": {
          "description": "We recommend pinning Kaikas to your taskbar for quicker access to your wallet.",
          "title": "Install the Kaikas extension"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension.",
          "title": "Refresh your browser"
        }
      },
      "qr_code": {
        "step1": {
          "title": "Open the Kaikas app",
          "description": "Put Kaikas app on your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap Scanner Icon in top right corner",
          "description": "Choose New Connection, then scan the QR code and confirm the prompt to connect."
        }
      }
    },

    "kaia": {
      "extension": {
        "step1": {
          "description": "We recommend pinning Kaia to your taskbar for quicker access to your wallet.",
          "title": "Install the Kaia extension"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension.",
          "title": "Refresh your browser"
        }
      },
      "qr_code": {
        "step1": {
          "title": "Open the Kaia app",
          "description": "Put Kaia app on your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap Scanner Icon in top right corner",
          "description": "Choose New Connection, then scan the QR code and confirm the prompt to connect."
        }
      }
    },

    "kraken": {
      "qr_code": {
        "step1": {
          "title": "Open the Kraken Wallet app",
          "description": "Add Kraken Wallet to your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap the QR icon and scan",
          "description": "Tap the QR icon on your homescreen, scan the code and confirm the prompt to connect."
        }
      }
    },

    "kresus": {
      "qr_code": {
        "step1": {
          "title": "Open the Kresus Wallet app",
          "description": "Add Kresus Wallet to your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap the QR icon and scan",
          "description": "Tap the QR icon on your homescreen, scan the code and confirm the prompt to connect."
        }
      }
    },

    "magicEden": {
      "extension": {
        "step1": {
          "title": "Install the Magic Eden extension",
          "description": "We recommend pinning Magic Eden to your taskbar for easier access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret recovery phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "metamask": {
      "qr_code": {
        "step1": {
          "title": "Open the MetaMask app",
          "description": "We recommend putting MetaMask on your home screen for quicker access."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Tap the scan button",
          "description": "After you scan, a connection prompt will appear for you to connect your wallet."
        }
      },

      "extension": {
        "step1": {
          "title": "Install the MetaMask extension",
          "description": "We recommend pinning MetaMask to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "nestwallet": {
      "extension": {
        "step1": {
          "title": "Install the NestWallet extension",
          "description": "We recommend pinning NestWallet to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "okx": {
      "qr_code": {
        "step1": {
          "title": "Open the OKX Wallet app",
          "description": "We recommend putting OKX Wallet on your home screen for quicker access."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Tap the scan button",
          "description": "After you scan, a connection prompt will appear for you to connect your wallet."
        }
      },

      "extension": {
        "step1": {
          "title": "Install the OKX Wallet extension",
          "description": "We recommend pinning OKX Wallet to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "omni": {
      "qr_code": {
        "step1": {
          "title": "Open the Omni app",
          "description": "Add Omni to your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap the QR icon and scan",
          "description": "Tap the QR icon on your home screen, scan the code and confirm the prompt to connect."
        }
      }
    },

    "1inch": {
      "qr_code": {
        "step1": {
          "description": "Put 1inch Wallet on your home screen for faster access to your wallet.",
          "title": "Open the 1inch Wallet app"
        },
        "step2": {
          "description": "Create a wallet and username, or import an existing wallet.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the Scan QR button"
        }
      }
    },

    "token_pocket": {
      "qr_code": {
        "step1": {
          "title": "Open the TokenPocket app",
          "description": "We recommend putting TokenPocket on your home screen for quicker access."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Tap the scan button",
          "description": "After you scan, a connection prompt will appear for you to connect your wallet."
        }
      },

      "extension": {
        "step1": {
          "title": "Install the TokenPocket extension",
          "description": "We recommend pinning TokenPocket to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "trust": {
      "qr_code": {
        "step1": {
          "title": "Open the Trust Wallet app",
          "description": "Put Trust Wallet on your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap WalletConnect in Settings",
          "description": "Choose New Connection, then scan the QR code and confirm the prompt to connect."
        }
      },

      "extension": {
        "step1": {
          "title": "Install the Trust Wallet extension",
          "description": "Click at the top right of your browser and pin Trust Wallet for easy access."
        },
        "step2": {
          "title": "Create or Import a wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up Trust Wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "uniswap": {
      "qr_code": {
        "step1": {
          "title": "Open the Uniswap app",
          "description": "Add Uniswap Wallet to your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap the QR icon and scan",
          "description": "Tap the QR icon on your homescreen, scan the code and confirm the prompt to connect."
        }
      }
    },

    "zerion": {
      "qr_code": {
        "step1": {
          "title": "Open the Zerion app",
          "description": "We recommend putting Zerion on your home screen for quicker access."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Tap the scan button",
          "description": "After you scan, a connection prompt will appear for you to connect your wallet."
        }
      },

      "extension": {
        "step1": {
          "title": "Install the Zerion extension",
          "description": "We recommend pinning Zerion to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "rainbow": {
      "qr_code": {
        "step1": {
          "title": "Open the Rainbow app",
          "description": "We recommend putting Rainbow on your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "You can easily backup your wallet using our backup feature on your phone."
        },
        "step3": {
          "title": "Tap the scan button",
          "description": "After you scan, a connection prompt will appear for you to connect your wallet."
        }
      }
    },

    "enkrypt": {
      "extension": {
        "step1": {
          "description": "We recommend pinning Enkrypt Wallet to your taskbar for quicker access to your wallet.",
          "title": "Install the Enkrypt Wallet extension"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension.",
          "title": "Refresh your browser"
        }
      }
    },

    "frame": {
      "extension": {
        "step1": {
          "description": "We recommend pinning Frame to your taskbar for quicker access to your wallet.",
          "title": "Install Frame & the companion extension"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension.",
          "title": "Refresh your browser"
        }
      }
    },

    "one_key": {
      "extension": {
        "step1": {
          "title": "Install the OneKey Wallet extension",
          "description": "We recommend pinning OneKey Wallet to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "paraswap": {
      "qr_code": {
        "step1": {
          "title": "Open the ParaSwap app",
          "description": "Add ParaSwap Wallet to your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap the QR icon and scan",
          "description": "Tap the QR icon on your homescreen, scan the code and confirm the prompt to connect."
        }
      }
    },

    "phantom": {
      "extension": {
        "step1": {
          "title": "Install the Phantom extension",
          "description": "We recommend pinning Phantom to your taskbar for easier access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret recovery phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "rabby": {
      "extension": {
        "step1": {
          "title": "Install the Rabby extension",
          "description": "We recommend pinning Rabby to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "ronin": {
      "qr_code": {
        "step1": {
          "description": "We recommend putting Ronin Wallet on your home screen for quicker access.",
          "title": "Open the Ronin Wallet app"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the scan button"
        }
      },

      "extension": {
        "step1": {
          "description": "We recommend pinning Ronin Wallet to your taskbar for quicker access to your wallet.",
          "title": "Install the Ronin Wallet extension"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension.",
          "title": "Refresh your browser"
        }
      }
    },

    "ramper": {
      "extension": {
        "step1": {
          "title": "Install the Ramper extension",
          "description": "We recommend pinning Ramper to your taskbar for easier access to your wallet."
        },
        "step2": {
          "title": "Create a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "safeheron": {
      "extension": {
        "step1": {
          "title": "Install the Core extension",
          "description": "We recommend pinning Safeheron to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "taho": {
      "extension": {
        "step1": {
          "title": "Install the Taho extension",
          "description": "We recommend pinning Taho to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "wigwam": {
      "extension": {
        "step1": {
          "title": "Install the Wigwam extension",
          "description": "We recommend pinning Wigwam to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "talisman": {
      "extension": {
        "step1": {
          "title": "Install the Talisman extension",
          "description": "We recommend pinning Talisman to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import an Ethereum Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your recovery phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "ctrl": {
      "extension": {
        "step1": {
          "title": "Install the CTRL Wallet extension",
          "description": "We recommend pinning CTRL Wallet to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "zeal": {
      "qr_code": {
        "step1": {
          "title": "Open the Zeal app",
          "description": "Add Zeal Wallet to your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap the QR icon and scan",
          "description": "Tap the QR icon on your homescreen, scan the code and confirm the prompt to connect."
        }
      },
      "extension": {
        "step1": {
          "title": "Install the Zeal extension",
          "description": "We recommend pinning Zeal to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "safepal": {
      "extension": {
        "step1": {
          "title": "Install the SafePal Wallet extension",
          "description": "Click at the top right of your browser and pin SafePal Wallet for easy access."
        },
        "step2": {
          "title": "Create or Import a wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up SafePal Wallet, click below to refresh the browser and load up the extension."
        }
      },
      "qr_code": {
        "step1": {
          "title": "Open the SafePal Wallet app",
          "description": "Put SafePal Wallet on your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap WalletConnect in Settings",
          "description": "Choose New Connection, then scan the QR code and confirm the prompt to connect."
        }
      }
    },

    "desig": {
      "extension": {
        "step1": {
          "title": "Install the Desig extension",
          "description": "We recommend pinning Desig to your taskbar for easier access to your wallet."
        },
        "step2": {
          "title": "Create a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "subwallet": {
      "extension": {
        "step1": {
          "title": "Install the SubWallet extension",
          "description": "We recommend pinning SubWallet to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your recovery phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      },
      "qr_code": {
        "step1": {
          "title": "Open the SubWallet app",
          "description": "We recommend putting SubWallet on your home screen for quicker access."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Tap the scan button",
          "description": "After you scan, a connection prompt will appear for you to connect your wallet."
        }
      }
    },

    "clv": {
      "extension": {
        "step1": {
          "title": "Install the CLV Wallet extension",
          "description": "We recommend pinning CLV Wallet to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      },
      "qr_code": {
        "step1": {
          "title": "Open the CLV Wallet app",
          "description": "We recommend putting CLV Wallet on your home screen for quicker access."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Tap the scan button",
          "description": "After you scan, a connection prompt will appear for you to connect your wallet."
        }
      }
    },

    "okto": {
      "qr_code": {
        "step1": {
          "title": "Open the Okto app",
          "description": "Add Okto to your home screen for quick access"
        },
        "step2": {
          "title": "Create an MPC Wallet",
          "description": "Create an account and generate a wallet"
        },
        "step3": {
          "title": "Tap WalletConnect in Settings",
          "description": "Tap the Scan QR icon at the top right and confirm the prompt to connect."
        }
      }
    },

    "ledger": {
      "desktop": {
        "step1": {
          "title": "Open the Ledger Live app",
          "description": "We recommend putting Ledger Live on your home screen for quicker access."
        },
        "step2": {
          "title": "Set up your Ledger",
          "description": "Set up a new Ledger or connect to an existing one."
        },
        "step3": {
          "title": "Connect",
          "description": "A connection prompt will appear for you to connect your wallet."
        }
      },
      "qr_code": {
        "step1": {
          "title": "Open the Ledger Live app",
          "description": "We recommend putting Ledger Live on your home screen for quicker access."
        },
        "step2": {
          "title": "Set up your Ledger",
          "description": "You can either sync with the desktop app or connect your Ledger."
        },
        "step3": {
          "title": "Scan the code",
          "description": "Tap WalletConnect then Switch to Scanner. After you scan, a connection prompt will appear for you to connect your wallet."
        }
      }
    },

    "valora": {
      "qr_code": {
        "step1": {
          "title": "Open the Valora app",
          "description": "We recommend putting Valora on your home screen for quicker access."
        },
        "step2": {
          "title": "Create or import a wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap the scan button",
          "description": "After you scan, a connection prompt will appear for you to connect your wallet."
        }
      }
    },

    "gate": {
      "qr_code": {
        "step1": {
          "title": "Open the Gate app",
          "description": "We recommend putting Gate on your home screen for quicker access."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap the scan button",
          "description": "After you scan, a connection prompt will appear for you to connect your wallet."
        }
      },
      "extension": {
        "step1": {
          "title": "Install the Gate extension",
          "description": "We recommend pinning Gate to your taskbar for easier access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret recovery phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "gemini": {
      "qr_code": {
        "step1": {
          "title": "Open keys.gemini.com",
          "description": "Visit keys.gemini.com on your mobile browser - no app download required."
        },
        "step2": {
          "title": "Create Your Wallet Instantly",
          "description": "Set up your smart wallet in seconds using your device's built-in authentication."
        },
        "step3": {
          "title": "Scan to Connect",
          "description": "Scan the QR code to instantly connect your wallet - it just works."
        }
      },
      "extension": {
        "step1": {
          "title": "Go to keys.gemini.com",
          "description": "No extensions or downloads needed - your wallet lives securely in the browser."
        },
        "step2": {
          "title": "One-Click Setup",
          "description": "Create your smart wallet instantly with passkey authentication - easier than any wallet out there."
        },
        "step3": {
          "title": "Connect and Go",
          "description": "Approve the connection and you're ready - the unopinionated wallet that just works."
        }
      }
    },

    "xportal": {
      "qr_code": {
        "step1": {
          "description": "Put xPortal on your home screen for faster access to your wallet.",
          "title": "Open the xPortal app"
        },
        "step2": {
          "description": "Create a wallet or import an existing one.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the Scan QR button"
        }
      }
    },

    "mew": {
      "qr_code": {
        "step1": {
          "description": "We recommend putting MEW Wallet on your home screen for quicker access.",
          "title": "Open the MEW Wallet app"
        },
        "step2": {
          "description": "You can easily backup your wallet using the cloud backup feature.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the scan button"
        }
      }
    },

    "zilpay": {
      "qr_code": {
        "step1": {
          "title": "Open the ZilPay app",
          "description": "Add ZilPay to your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap the scan button",
          "description": "After you scan, a connection prompt will appear for you to connect your wallet."
        }
      }
    },

    "nova": {
      "qr_code": {
        "step1": {
          "title": "Open the Nova Wallet app",
          "description": "Add Nova Wallet to your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap the scan button",
          "description": "After you scan, a connection prompt will appear for you to connect your wallet."
        }
      }
    }
  }
}
`;e.s(["en_US_default",()=>t])},166689,e=>{e.v(t=>Promise.all(["static/chunks/c669cd86abcc8525.js"].map(t=>e.l(t))).then(()=>t(138168)))},495106,e=>{e.v(e=>Promise.resolve().then(()=>e(68878)))},893154,e=>{e.v(t=>Promise.all(["static/chunks/78b7f0f627a67123.js","static/chunks/d52ca8e58d939c4a.js","static/chunks/0f084b179953ee82.js"].map(t=>e.l(t))).then(()=>t(554316)))},998271,e=>{e.v(t=>Promise.all(["static/chunks/a8792bec446297b8.js","static/chunks/fe667d184152d79d.js"].map(t=>e.l(t))).then(()=>t(38007)))},848958,e=>{e.v(t=>Promise.all(["static/chunks/5545d25ca2d6370f.js"].map(t=>e.l(t))).then(()=>t(411948)))},809523,e=>{e.v(t=>Promise.all(["static/chunks/6bba1677026a8099.js"].map(t=>e.l(t))).then(()=>t(494483)))},460012,e=>{e.v(t=>Promise.all(["static/chunks/edc02f31ba733b6e.js","static/chunks/c791e74e33420f14.js"].map(t=>e.l(t))).then(()=>t(830295)))},670971,e=>{e.v(t=>Promise.all(["static/chunks/aabafb37de370794.js"].map(t=>e.l(t))).then(()=>t(226354)))},492950,e=>{e.v(t=>Promise.all(["static/chunks/046402eeb6c6ff8e.js"].map(t=>e.l(t))).then(()=>t(889468)))},21918,e=>{e.v(t=>Promise.all(["static/chunks/569300798fec3c19.js"].map(t=>e.l(t))).then(()=>t(570649)))},61107,e=>{e.v(t=>Promise.all(["static/chunks/35b528c760b2148e.js"].map(t=>e.l(t))).then(()=>t(771343)))},418421,e=>{e.v(t=>Promise.all(["static/chunks/bd176cde9a2c17cd.js"].map(t=>e.l(t))).then(()=>t(551026)))},61600,e=>{e.v(t=>Promise.all(["static/chunks/4172397b8e617f81.js"].map(t=>e.l(t))).then(()=>t(708274)))},116082,e=>{e.v(t=>Promise.all(["static/chunks/03280e6577eaeaa9.js"].map(t=>e.l(t))).then(()=>t(446460)))},550034,e=>{e.v(t=>Promise.all(["static/chunks/4ea9a772abdeb0fa.js"].map(t=>e.l(t))).then(()=>t(580118)))},581008,e=>{e.v(t=>Promise.all(["static/chunks/3fec459edf221f46.js"].map(t=>e.l(t))).then(()=>t(436583)))},549936,e=>{e.v(t=>Promise.all(["static/chunks/d2ec55418b0d2f72.js"].map(t=>e.l(t))).then(()=>t(147741)))},193387,e=>{e.v(t=>Promise.all(["static/chunks/1a87f4a3c933d19d.js"].map(t=>e.l(t))).then(()=>t(362006)))},714373,e=>{e.v(t=>Promise.all(["static/chunks/4c1895810a89637d.js"].map(t=>e.l(t))).then(()=>t(851684)))},34876,e=>{e.v(t=>Promise.all(["static/chunks/514d7b11cb885979.js"].map(t=>e.l(t))).then(()=>t(165973)))},585945,e=>{e.v(t=>Promise.all(["static/chunks/c257dd2d44e42325.js"].map(t=>e.l(t))).then(()=>t(837929)))},63081,e=>{e.v(t=>Promise.all(["static/chunks/0086cfed65de7b1b.js"].map(t=>e.l(t))).then(()=>t(931150)))},999044,e=>{e.v(t=>Promise.all(["static/chunks/2023800a18db6522.js"].map(t=>e.l(t))).then(()=>t(221437)))},251464,e=>{e.v(t=>Promise.all(["static/chunks/f01225c0d7341fd9.js"].map(t=>e.l(t))).then(()=>t(357424)))},146506,e=>{e.v(t=>Promise.all(["static/chunks/5e059416f4eb239c.js"].map(t=>e.l(t))).then(()=>t(22035)))},966583,e=>{e.v(t=>Promise.all(["static/chunks/429a62326c67c789.js"].map(t=>e.l(t))).then(()=>t(576590)))},545533,e=>{e.v(t=>Promise.all(["static/chunks/507d06f7d17f6583.js"].map(t=>e.l(t))).then(()=>t(69798)))},280916,e=>{e.v(t=>Promise.all(["static/chunks/e10d60d4917fdc45.js"].map(t=>e.l(t))).then(()=>t(383405)))},981173,e=>{e.v(t=>Promise.all(["static/chunks/eb65f5835e098781.js"].map(t=>e.l(t))).then(()=>t(254171)))},576484,e=>{e.v(t=>Promise.all(["static/chunks/e9c411ce6aaac1b2.js"].map(t=>e.l(t))).then(()=>t(309111)))},154054,e=>{e.v(t=>Promise.all(["static/chunks/a0dfa97d2883cc7e.js"].map(t=>e.l(t))).then(()=>t(758319)))},940753,e=>{e.v(t=>Promise.all(["static/chunks/52da9b8b404e7031.js"].map(t=>e.l(t))).then(()=>t(277478)))},662382,e=>{e.v(t=>Promise.all(["static/chunks/e43a2be6751f719c.js"].map(t=>e.l(t))).then(()=>t(420262)))},314028,e=>{e.v(t=>Promise.all(["static/chunks/e44fb987f7b0c483.js"].map(t=>e.l(t))).then(()=>t(378845)))},624300,e=>{e.v(t=>Promise.all(["static/chunks/0208419f235d791a.js"].map(t=>e.l(t))).then(()=>t(212715)))},355429,e=>{e.v(t=>Promise.all(["static/chunks/a276645b13be8400.js"].map(t=>e.l(t))).then(()=>t(943575)))},259469,e=>{e.v(t=>Promise.all(["static/chunks/33c319d9aa155c45.js"].map(t=>e.l(t))).then(()=>t(48970)))},89230,e=>{e.v(t=>Promise.all(["static/chunks/9c8002706677532c.js"].map(t=>e.l(t))).then(()=>t(393080)))},298943,e=>{e.v(t=>Promise.all(["static/chunks/2a88f1be48c304a6.js"].map(t=>e.l(t))).then(()=>t(980293)))},551868,e=>{e.v(t=>Promise.all(["static/chunks/670816e2c0ad749c.js"].map(t=>e.l(t))).then(()=>t(577438)))},949562,e=>{e.v(t=>Promise.all(["static/chunks/1ca4603c1b08c5cb.js"].map(t=>e.l(t))).then(()=>t(158119)))},500575,e=>{e.v(t=>Promise.all(["static/chunks/36bec8bdda9f53cc.js"].map(t=>e.l(t))).then(()=>t(105070)))},908389,e=>{e.v(t=>Promise.all(["static/chunks/59c45208d0a7358a.js"].map(t=>e.l(t))).then(()=>t(61832)))},931351,e=>{e.v(t=>Promise.all(["static/chunks/811454a7fc51e6a8.js"].map(t=>e.l(t))).then(()=>t(388156)))},142299,e=>{e.v(t=>Promise.all(["static/chunks/6aac862d2c44c9a9.js"].map(t=>e.l(t))).then(()=>t(734764)))},202757,e=>{e.v(t=>Promise.all(["static/chunks/2ecb0c8013c8020d.js"].map(t=>e.l(t))).then(()=>t(148185)))},17226,e=>{e.v(t=>Promise.all(["static/chunks/d1b3032b3ae47bc6.js"].map(t=>e.l(t))).then(()=>t(572492)))},473464,e=>{e.v(t=>Promise.all(["static/chunks/11b03d1a8ba6b47b.js"].map(t=>e.l(t))).then(()=>t(915234)))},287534,e=>{e.v(t=>Promise.all(["static/chunks/22533d50fd10ad1e.js"].map(t=>e.l(t))).then(()=>t(546056)))},428953,e=>{e.v(t=>Promise.all(["static/chunks/3241a5eb38e3e62f.js"].map(t=>e.l(t))).then(()=>t(790254)))},424377,e=>{e.v(t=>Promise.all(["static/chunks/56acf571d17b2ce4.js"].map(t=>e.l(t))).then(()=>t(811320)))},370555,e=>{e.v(t=>Promise.all(["static/chunks/34960e76f29ba9f2.js"].map(t=>e.l(t))).then(()=>t(795475)))},535219,e=>{e.v(t=>Promise.all(["static/chunks/5cafa150ae2d3f3e.js"].map(t=>e.l(t))).then(()=>t(712391)))},530388,e=>{e.v(t=>Promise.all(["static/chunks/5a144b62a053aa29.js"].map(t=>e.l(t))).then(()=>t(716391)))},232300,e=>{e.v(t=>Promise.all(["static/chunks/fa21fce625670344.js"].map(t=>e.l(t))).then(()=>t(311972)))},692556,e=>{e.v(t=>Promise.all(["static/chunks/b1f9a9a9432d8dc8.js"].map(t=>e.l(t))).then(()=>t(297279)))},966044,e=>{e.v(t=>Promise.all(["static/chunks/96952ea6513d43f0.js"].map(t=>e.l(t))).then(()=>t(629261)))},402279,e=>{e.v(t=>Promise.all(["static/chunks/71417a9db05af4fa.js"].map(t=>e.l(t))).then(()=>t(251786)))},167800,e=>{e.v(t=>Promise.all(["static/chunks/d7770bfd222592af.js"].map(t=>e.l(t))).then(()=>t(384989)))},854439,e=>{e.v(t=>Promise.all(["static/chunks/439400d39db97ebd.js"].map(t=>e.l(t))).then(()=>t(385793)))},62665,e=>{e.v(t=>Promise.all(["static/chunks/4038f7c0fbc22c6d.js"].map(t=>e.l(t))).then(()=>t(155903)))},757282,e=>{e.v(t=>Promise.all(["static/chunks/24b39003e53b55f2.js"].map(t=>e.l(t))).then(()=>t(388199)))},160235,e=>{e.v(t=>Promise.all(["static/chunks/bd06a726f428a443.js"].map(t=>e.l(t))).then(()=>t(495067)))},681483,e=>{e.v(t=>Promise.all(["static/chunks/17b6daa1b149e831.js"].map(t=>e.l(t))).then(()=>t(52326)))},182119,e=>{e.v(t=>Promise.all(["static/chunks/9edcdffb91d26b65.js"].map(t=>e.l(t))).then(()=>t(140144)))},785683,e=>{e.v(t=>Promise.all(["static/chunks/5e57330640b56ad7.js"].map(t=>e.l(t))).then(()=>t(357886)))},361196,e=>{e.v(t=>Promise.all(["static/chunks/d2ea10e31397dc0f.js"].map(t=>e.l(t))).then(()=>t(660951)))},923846,e=>{e.v(t=>Promise.all(["static/chunks/62f98d7cb1221016.js"].map(t=>e.l(t))).then(()=>t(595888)))},1135,e=>{e.v(t=>Promise.all(["static/chunks/6ef390492b2102bb.js"].map(t=>e.l(t))).then(()=>t(182639)))},581687,e=>{e.v(t=>Promise.all(["static/chunks/87912562788d54cb.js"].map(t=>e.l(t))).then(()=>t(790598)))},989001,e=>{e.v(t=>Promise.all(["static/chunks/ea1e6540fe305391.js"].map(t=>e.l(t))).then(()=>t(560930)))},495458,e=>{e.v(t=>Promise.all(["static/chunks/80494b35a28e923c.js"].map(t=>e.l(t))).then(()=>t(169958)))},952498,e=>{e.v(t=>Promise.all(["static/chunks/ca5aaea910e28d3f.js"].map(t=>e.l(t))).then(()=>t(594885)))},190474,e=>{e.v(t=>Promise.all(["static/chunks/4af7d471fe577ed0.js"].map(t=>e.l(t))).then(()=>t(577283)))},464095,e=>{e.v(t=>Promise.all(["static/chunks/ab48af446f94eb24.js"].map(t=>e.l(t))).then(()=>t(468313)))},379371,e=>{e.v(t=>Promise.all(["static/chunks/102ba49bf767d82b.js"].map(t=>e.l(t))).then(()=>t(945410)))},843084,e=>{e.v(t=>Promise.all(["static/chunks/e3c48e2a87673931.js"].map(t=>e.l(t))).then(()=>t(971647)))},145859,e=>{e.v(t=>Promise.all(["static/chunks/bc66cc1c6d197930.js"].map(t=>e.l(t))).then(()=>t(413336)))},116777,e=>{e.v(t=>Promise.all(["static/chunks/ecd2d1579f3efa19.js"].map(t=>e.l(t))).then(()=>t(509723)))},520236,e=>{e.v(t=>Promise.all(["static/chunks/d339dd569eb1429d.js"].map(t=>e.l(t))).then(()=>t(677885)))},791298,e=>{e.v(t=>Promise.all(["static/chunks/563ded885156b123.js"].map(t=>e.l(t))).then(()=>t(840263)))},611012,e=>{e.v(t=>Promise.all(["static/chunks/c76c7dc9ec91c3d1.js"].map(t=>e.l(t))).then(()=>t(793955)))}]);