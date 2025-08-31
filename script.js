// // // let subject="java Script";
// // // console.log(subject.length);
// // // console.log(subject.at(7));
// // // console.log(subject.charAt(7));
// // // console.log(subject.split(" "));
// // // console.log(subject.substring(4,0));
// // // console.log(subject.slice(0,4));
// // // console.log(subject.substr(5,));
// // // console.log(subject.concat(" React js"));
// // // console.log(subject);
// // // let newSubject=subject.replace("Script","patternclass");
// // // let newSbject=subject.replaceAll("a","p");
// // // console.log(newSubject);
// // // console.log(newSbject);
// // // console.log(subject.trim());
// // // console.log(subject.toUpperCase());
// // // console.log(subject.toLowerCase());
// // // console.log(subject.startsWith("S",5));
// // // console.log(subject.repeat(50));
// // // console.log(subject.endsWith("java",5));

// // let arr=[1,2,3,4,5,6,7,8,9];
// // console.log(arr.length);
// // let b=arr.toString();
// // console.log(arr.toString());
// // console.log(b);
// // console.log(typeof(b));
// // console.log(typeof(arr));
// // console.log(arr.at(5));
// // console.log(arr.join(""));
// // console.log(arr.pop());
// // console.log(arr.push(9));
// // console.log(arr.unshift(5));
// // console.log(arr.shift())
// // console.log(arr.splice(arr.length-2,1));
// // console.log(arr);
// // console.log(arr.slice(0,5));
// // console.log(arr.includes(9));
// // console.log(arr.indexOf(9));
// // console.log(arr.sort((a,b) => {return a-b}));


// // let a=[1,2,3,4];
// // let b=a.map((a)=>  Math.pow(a,2))
// // console.log(b);





// const products = [
// 	{category:"Electronics", pname:"Smartphone", price:699},
// 	{category:"Electronics", pname:"Laptop", price:999},
// 	{category:"Home_Appliances", pname:"Refrigerator", price:1200},
// 	{category:"Home_Appliances", pname:"Washing Machine", price:800},
// 	{category:"Furniture", pname:"Sofa", price:1500},
// 	{category:"Furniture", pname:"Dining Table", price:900}
// ]

// // let categories ={
// // 	Electronics:["Smartphone","Laptop"],
// // 	Home_Appliances:["Refrigerator","Washing Machine"],
// // 	Furniture:["Sofa","Dining Table"]
// // }


// const products = [
// 	{category:"Electronics", pname:"Smartphone", price:699},
// 	{category:"Electronics", pname:"Laptop", price:999},
// 	{category:"Home_Appliances", pname:"Refrigerator", price:1200},
// 	{category:"Home_Appliances", pname:"Washing Machine", price:800},
// 	{category:"Furniture", pname:"Sofa", price:1500},
// 	{category:"Furniture", pname:"Dining Table", price:900}
// ]

// let categories ={};

// for (let product of products) {
// 	if (categories[product.category]) {
// 		categories[product.category].push(product.pname);
// 	} else {
// 		categories[product.category] = [product.pname]; 
// 	}
// }

// console.log("categories",categories);


