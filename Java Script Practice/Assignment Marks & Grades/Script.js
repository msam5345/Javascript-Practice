 document.write('<u>  <h1>  <i> Welcome  </i>  </u>  </h1>  <br>')
console.log('Welcome')

let eng = parseFloat(prompt("Enter Your English Marks"))
let urdu = parseFloat(prompt("Enter Your Urdu Marks"))
let Maths = parseFloat(prompt("Enter Your Maths Marks"))
let Phy = parseFloat(prompt("Enter Your Physics Marks"))

let obtainedmarks = eng+urdu+Maths+Phy;

let perc=(obtainedmarks/400)*100

let space = " ";

// document.write('obtained Marks' + space  + obtainedmarks + "<br>")
// document.write("Percentage" + space  + perc.toFixed(2) + "%" + "<br>")

// console.log('obtained Marks' + space + obtainedmarks )
// console.log("Percentage" + space + perc + "%" ) 

if (perc<= 100 && perc >= 80)
{
    document.write('obtained Marks' + space  + obtainedmarks + "<br>");
    document.write("Percentage" + space  + perc.toFixed(2) + "%" + "<br>");
    document.write("Grade Is A+* <br>");
    document.write("Georgeous Performance😍");
    console.log('obtained Marks' + space + obtainedmarks );
    console.log("Percentage" + space + perc + "%" ) ;
    console.log("Grade Is A+*");
    console.log("Georgeous Performance");
}
else if (perc < 80 && perc >= 70)
 
    {
        document.write('obtained Marks' + space  + obtainedmarks + "<br>");
        document.write("Percentage" + space  + perc.toFixed(2) + "%" + "<br>");
        document.write("Grade Is A* <br>");
        document.write("Excellent Work❤");
        console.log('obtained Marks' + space + obtainedmarks );
        console.log("Percentage" + space + perc + "%" ) ;
        console.log("Grade Is A*");
        console.log("Excellent Work");
    }
   else if (perc <=70 && perc >= 60)
    {
         document.write('obtained Marks' + space  + obtainedmarks + "<br>");
         document.write("Percentage" + space  + perc.toFixed(2) + "%" + "<br>");  
         document.write("Grade Is B* <br>");
         document.write("Good Work👌");
         console.log('obtained Marks' + space + obtainedmarks );
         console.log("Percentage" + space + perc + "%" ) ;
         console.log("Grade Is B*");
         console.log("Good Work");
    }
     else if (perc <=60 && perc >= 50)
            { 
            document.write('obtained Marks' + space  + obtainedmarks + "<br>");
            document.write("Percentage" + space  + perc.toFixed(2) + "%" + "<br>");    
            document.write("Grade Is C* <br>");
            document.write("Hope you are better Performance on next time");
            console.log('obtained Marks' + space + obtainedmarks );
            console.log("Percentage" + space + perc + "%" ) ;
            onsole.log("Grade Is C*");
            console.log("Hope you are better Performance on next time");
             }
        else if (perc <=50 && perc >= 20)
                {
                document.write('obtained Marks' + space + obtainedmarks + "<br>");
                document.write("Percentage" + space  + perc.toFixed(2) + "%" + "<br>");
                document.write("Grade Is Fail* <br>");
                document.write("You Need Improvisation");
                console.log('obtained Marks' + space + obtainedmarks);
                console.log("Percentage" + space);
                console.log("You Need Improvisation");
                }
        else
        { 
            document.write("Please Enter Valid Numbers" + "<br>");
            document.write('Grade Or Percentage Are Not Found!')
            console.log("Please Enter Valide Numbbers");
            console.log('Grade Or Percentage Are Not Found!')
        }