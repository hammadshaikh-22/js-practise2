
// *
// **
// ***
// ****
// *****

// dry run

// i   i<5     j   j<=i    j++          star
// 0    true   0   1<=0     0+1=>1             *
// 1   true    0   2<=1                         **       
// 2   true    1   3<=2                         ***
// 3   true    3   3<=3                         ****
//        *
//       ***
//     ******
//    ********                 


for (var i = 0; i < 6; i++) {
    for (var k = 6; k > i; k--) {
        document.writeln("&nbsp;")

    }
    for (var j = 0; j <= i; j++) {
        document.writeln("*")
    }
    document.writeln("<br/>")
}

for (var i = 6; i >= 0; i--) {
    for (k = 6; k > i; k--) {
        document.writeln("&nbsp;")
    }


    for (var j = 0; j <= i; j++) {
        document.writeln("*")
    }
    document.writeln("<br/>")
}


// for (var i = 0; i < 5; i++) {
    
//     for (var j = 0; j <= i; j++) {
//         console.log("*")
//     }
//     console.log("\n")
// }