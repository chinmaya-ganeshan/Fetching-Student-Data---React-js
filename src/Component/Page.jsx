import React, { useState, useRef } from "react";

import close from "./Img/close.png";
import maxi from "./Img/maximize.png";
import mini from "./Img/minimize.png";
import search from './Img/search.png';
import Draggable from "react-draggable";
import './Page.css'


const Page = () => {

    const nodeRef = useRef(null)
    const [inputValue, setInputValue] = useState('');
    const [isVisible, setIsVisible] = useState(false)

    const [data, setData] = useState(null); //syntax
    const [selectedText, setSelectedText] = useState("");
    const [firstElementData, setFirstElementData] = useState(null); //syntax
    const [oneRowData, setOneRowData] = useState(null);

    const jsonData = {

        "USER_ID_ASDASD": {
            "LABEL": "USER_ID",
            "HIDDEN": "N",
            "FILTER": "Y",
            "DBVAL": [
                "ASDASDASD",
                "4531",
                "444",
                "4321",
                "322",
                "ASDASD",
                "4333",
                "321",
                "32212",
                "2232",
                "33221",
                "22332",
                "1234",
                "2221",
                "32322",
                "INFO",
                "APPUSER",
                "INFO1",
                "qwq",
                "156",
                "12378",
                "432321",
                "4332",
                "5342",
                "4334223",
                "1231",
                "432",
                "453",
                "12323",
                "12312",
                "5432",
                "555",
                "23111",
                "231",
                "123",
                "3222",
                "3243",
                "3232",
                "22",
                "1212",
                "2332",
                "34343",
                "432432",
                "323",
                "43243",
                "12311"
            ]
        },
        "USER_NAME_ABC": {
            "LABEL": "USER_NAME",
            "HIDDEN": "N",
            "FILTER": "Y",
            "DBVAL": [
                "shan",
                "fdaa",
                "sdd",
                "sds",
                "sdfdsf",
                "sdfds",
                "sddds",
                "sdsd",
                "sds",
                "asdsa",
                "eweew",
                "asdsd",
                "asdf",
                "ewew",
                "asds",
                "Info Admin",
                "Application Admin",
                "Info Admin",
                "qw",
                "qwe",
                "qwee",
                "sddd",
                "sadd",
                "sdsfd",
                "sdfdsf",
                "qwq",
                "asdf",
                "sadd",
                "dsdd",
                "asdds",
                "sdfsf",
                "dfd",
                "sdfd",
                "dfsd",
                "mahesh",
                "sam",
                "eew",
                "dss",
                "dfrefe",
                "qqqq",
                "sdfdsf",
                "dffdfd",
                "ddsd",
                "DSFSF",
                "ffdf",
                "Rakesh"
            ]
        },

        "USER_NAME_ABC1": {
            "LABEL": "USER_NAME",
            "HIDDEN": "N",
            "FILTER": "Y",
            "DBVAL": [
                "shan",
                "fdaa",
                "sdd",
                "sds",
                "sdfdsf",
                "sdfds",
                "sddds",
                "sdsd",
                "sds",
                "asdsa",
                "eweew",
                "asdsd",
                "asdf",
                "ewew",
                "asds",
                "Info Admin",
                "Application Admin",
                "Info Admin",
                "qw",
                "qwe",
                "qwee",
                "sddd",
                "sadd",
                "sdsfd",
                "sdfdsf",
                "qwq",
                "asdf",
                "sadd",
                "dsdd",
                "asdds",
                "sdfsf",
                "dfd",
                "sdfd",
                "dfsd",
                "mahesh",
                "sam",
                "eew"
            ]
        }

    };

    //handleInputChange function is used for getting the search input field value and setting as setInputVaue
    const handleInputChange = (event) => {
        setInputValue(event.target.value);
    };

    //handleButtonClick function is used for setting hidden input field value with the help of inputValue 
    const handleButtonClick = () => {
        if (`${inputValue}` !== "") {
            // alert(`Input Value: ${inputValue}`);
            const val = `${inputValue}`
            const hid = document.getElementById("hid")
            hid.value = val;
            console.log(hid);
        }
        // else {
        //      alert("Enter any value to search");
        // }
    };


    //toggleVisibility function is used to change the visiblity of div element into false so that it will be hidden    
    const toggleVisibility = () => {
        
        setIsVisible(!isVisible);
       
       
    };

    const crossFunc =() =>{
        window.location.reload(false);
    }


    //enlargeDiv function is used to change the div element size into big 
    function enlargeDiv() {
        const divDisp = document.getElementById('div-disp');
        console.log("divDisp::",divDisp);
        
        divDisp.style.width = '700px';
        divDisp.style.height = '200px';
        const divInInDisp = document.getElementById("div-in-in");
        divInInDisp.style.marginLeft = "589px";
        const divInInFetch = document.getElementById("btn");
        divInInFetch.style.marginLeft = "350px";
        const divField = document.getElementById('divfield');
        divField.style.width = '650px'

        const position = document.getElementById('position');
        position.style.zoom = 1.5;
        const tableDiv = document.getElementById('tabdiv');
        tableDiv.style.width = '680px';
        tableDiv.style.height = '210px';
        
    }

    //enlargeDiv function is used to change the div element size into back size
    function resize() {
        const divReDisp = document.getElementById('div-disp');
        divReDisp.style.width = '380px';
        divReDisp.style.height = '130px';
        const divInInDisp = document.getElementById("div-in-in");
        divInInDisp.style.marginLeft = "269px";
        const divInInFetch = document.getElementById("btn");
        divInInFetch.style.marginLeft = "200px";
          const divField = document.getElementById('divfield');
        divField.style.width = '330px'
        const position = document.getElementById('position');
        position.style.zoom = 1;
        const tableDiv = document.getElementById('tabdiv');
        tableDiv.style.width = '363px';
        tableDiv.style.height = '140px';
    }

function stick(){
    const fetch = document.getElementById("buttonlast");
    fetch.style.marginTop = "-70px";
    const seaRes = document.getElementById("seaRes");
    seaRes.style.marginTop = "100px";
}

    const loadData = () => {
        const keys = Object.keys(jsonData);
        let maxLength = 0;

        //longest array length in DBVAL
        for (let i = 0; i < keys.length; i++) {
            const key = keys[i];
            if (jsonData[key].DBVAL.length > maxLength) {
                maxLength = jsonData[key].DBVAL.length;
            }
        }

        //Create an array of objects dynamically
        let formattedData = [];
        for (let i = 0; i < maxLength; i++) {
            let row = {};
            for (let j = 0; j < keys.length; j++) {
                const key = keys[j];
                row[key] = jsonData[key].DBVAL[i] !== undefined ? jsonData[key].DBVAL[i] : "";
            }
            formattedData.push(row);
        }


        setData(formattedData);
    };


    const getColumnNames = () => {
        return data && data.length > 0 ? Object.keys(data[0]) : [];   //returns key inside student  
    };

    const handlClick = (value) => {
        console.log(value);
        setSelectedText(value);
    };

    const Searched = () => {

        const keys = Object.keys(jsonData);


        let inputtSearchedData = getColumnNames().map(hij => document.getElementById(hij).value)
        let firstElement = inputtSearchedData[0];
        console.log(firstElement); //value inserted in input field
        setFirstElementData(firstElement)



        const jj = jsonData[keys[0]].DBVAL //values of first column
        if (jj.includes(firstElement)) {
            var indexValue = jj.indexOf(firstElement)
            console.log(indexValue);
        } else {
            console.log("element not there")
        }


        let i = indexValue;
        let gh = data && data.length > 0 ? Object(data[i]) : [];
        console.log(gh);
        let arrrr = Object.values(gh)
        //console.log(arrrr)
        setOneRowData(arrrr);


    }


    return (
        <div id="div1" >
            <div id="stuDiv">
            <label htmlFor="inp1" id="lab1">Student Roll No : </label><input type="text" id="inp1" value={selectedText} onChange={handleInputChange} required />
            <button id="but1" onClick={event => {
                toggleVisibility();
                handleButtonClick();
                loadData(); 
            }} > {isVisible ? <img src={search} alt="🔍" id="img1" /> : <img src={search} alt="🔍" id="img2" />}</button>
            </div>
            <Draggable nodeRef={nodeRef}>

                <div ref={nodeRef}
                    style={{
                        display: isVisible ? 'block' : 'none',
                    }} id="div-disp" className="box">

                    <div id="div-in">
                        <p id="lov" style={{ color: "white", fontSize: "12px" }} >List Of Value</p>
                        <div id="div-in-in">
                            <button id="minus" onClick={resize}><img src={mini} alt="minimize" /></button>
                            <button id="box" onClick={enlargeDiv}><img src={maxi} alt="maximize" /></button>
                            <button id="cross" onClick={ () => {toggleVisibility();crossFunc();}}><img src={close} alt="close" /></button>
                        </div>
                    </div>

                    <div id="field">
                        <fieldset id="Fieldset">
                            <legend style={{ color: "gray", textAlign: "left", fontSize: "14px" }}><b>Case Sensitive</b></legend>
                            <div id="divfield">
                            
                                <div id="values">
                                    {getColumnNames().map((col, index) => (
                                        <p key={index}>{col.toUpperCase()}<input type="text" id={col} name="values" style={{ width: "80px", height: "10px", fontSize: "10px", marginLeft: "5px"}}></input></p>
                                    )
                                    )
                                    }
                                    
                                    <div id ="buttonlast">
                                    <button onClick={() => { loadData(); Searched(); }} id="btn">Fetch</button>    
                                    </div>
                                </div>
                                
                                

                        

                                    
                                
                                {/* <label htmlFor="inp2" id="lab2" style={{ fontSize: "13px" }}>Student Id<input type="text" id="inp2" name="inp2" style={{ width: "100px" }} /></label>
                                <button id="fetch" >Fetch</button> */}
                            </div>
                            <b style={{ color: "gray", marginLeft: "6px", fontSize: "14px" }} id="seaRes">Search Results</b>
                        </fieldset>

                    </div>

<div id ="combinedtable">
{firstElementData ? (<div id ="tabdiv">
      
      <table border="1" cellPadding="2" cellSpacing="0" id ="position" >
       <thead id ='tablehead'>
         <tr >
          {getColumnNames().map((column, index) => (
              <th  key={index}>{column.toUpperCase()}</th>
            ))}
          </tr>
        </thead>
        <tbody id = "tablebody">
         
        
            <tr >
              {oneRowData.map((column, colIndex) => (
                <td key={colIndex} onClick={() => {handlClick([column]);toggleVisibility();}}>{[column]}</td>
              ))}
            </tr>
          
        </tbody>
      </table></div>
    ) : data ? (<div id ="tabdiv">
      
      <table border="1" cellPadding="2" cellSpacing="0" id ="position" >
       <thead id ='tablehead'>
         <tr>
          {getColumnNames().map((column, index) => (
              <th key={index}>{column.toUpperCase()}</th>
            ))}
          </tr>
        </thead>
        <tbody id = "tablebody">
         
        {data.map((row, rowIndex) => (
            <tr key={rowIndex} >
              {getColumnNames().map((column, colIndex) => (
                <td key={colIndex} onClick={() => {handlClick(row[column]);toggleVisibility();}}>{row[column]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table></div>
    ) : (
     
      ''
    )
    
 }
</div>


                    <div>
                        <input type="hidden" id="hid" name="hid" />
                    </div>

                </div>
            </Draggable>
        </div>
    )
}
export default Page