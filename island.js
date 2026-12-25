const N=16
export function initial(){
 const o=[]
 function add(id,x,z,turn=0){o.push({id,x,z,turn})}
 for(let x=0;x<N;x++)for(let z=0;z<N;z++){
 if((z===8||z===9||x===7||x===8||((x===3||x===12)&&z>=5&&z<8)))add('garden-stone-path',x,z)
 else if(z>10&&z<15&&x>1&&x<6)add('simple-brick-path',x,z)
 }
 add('mu-f4387-starry-moment-clockhouse',2,2);add('sprouting-star-gazebo',11,3);add('wheatfield-windmill',10,1);add('bot-ginkgo',12,1);add('potted-lily',10,4);add('potted-lily',13,4)
 add('sprouting-star-fountain',7,8)
 for(let x of [0,6,8,14])for(let z of [0,2,4]){
 if(x===6&&z===4)continue
 add(z===2||x===6||x===8?'bot-fir':(x===14?'bot-taffean-flower-tree':'bot-apple-tree'),x,z)
 }
 for(let x of [2,4])add(x===2?'bot-mango-tree':'bot-plum-tree',x,0)
 for(let x of [0,1,2,4,5,6,9,10,11,13,14,15]){
 add('mu-f4365-rustic-wooden-fence',x,7)
 add(x%3===0?'bot-p5882':x%2===0?'bot-p5881':'bot-p5910',x,6)
 }
 for(let x of [1,6,9,14])add('laneway-streetlamp',x,10)
 add('mu-f4505-moonlit-crane-plum-pavilion',12,11)
 add('emerald-garden-gazebo',3,11)
 add('park-bench',10,12,1);add('park-bench',13,14,2)
 add('mn-sun-woven-round-table',3,13);add('mn-sun-woven-armchair',2,13,1);add('mn-sun-loveseat',4,13,3)
 for(let x of [0,14])add(x?'bot-hexian-flower-tree':'bot-bamboo',x,11)
 add('bot-welcoming-pine',0,14);add('bot-avocado-tree',9,14)
 for(let x of [2,3,4,5,6,11,12,13,14,15])add(x%2?'bot-azalea-bush':'bot-gardenia-bush',x,15)
 for(let x of [1,6,9,14])add('bot-p5941',x,13)
 return o
}
