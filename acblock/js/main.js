// import * as Blockly from "https://unpkg.com/blockly/blockly.min.js";
// import { javascriptGenerator } from "https://unpkg.com/blockly/javascript.min.js";
// import { pythonGenerator } from "https://unpkg.com/blockly/python.min.js";
// import { phpGenerator } from "https://unpkg.com/blockly/php.min.js";
// import { luaGenerator } from "https://unpkg.com/blockly/lua.min.js";
// import { dartGenerator } from "https://unpkg.com/blockly/dart.min.js";

function initWorkspace() {
    // Blockly Workspace Initialization
    const workspace = Blockly.inject('blocklyDiv', {
        toolbox: toolboxConfig,
        grid: {spacing: 20, length: 3, colour: "#ccc", snap: true},
        zoom: {
            controls: true,
            wheel: true,
            startScale: 1.0,
            maxScale: 3,
            minScale: 0.3,
            scaleSpeed: 1.2,
            pinch: true
        },
        trashcan: true
    });

    let nav = new NavigationController();
    nav.init();
    nav.addWorkspace(workspace);

    document.getElementById("runButton").addEventListener("click", () => {
        generateCode(Blockly.getMainWorkspace());
        try {
            eval(document.getElementById("codeOutput").textContent);
        } catch (error) {
            alert("Error executing JavaScript code: " + error.message);
        }
    });

    document.getElementById("languageSelect").addEventListener("change", generateCode);
    document.getElementById("loadXmlButton").addEventListener("click", ()=> loadXmlToWorkspace(workspace));
    document.getElementById("programSelect").addEventListener("change", loadProgramXmlToTextArea);
}

async function loadProgramXmlToTextArea(selectElementId = "programSelect", textAreaId = "xmlTextArea") {
    const select = document.getElementById("programSelect");
    const textArea = document.getElementById(textAreaId);

    if (!select || !textArea) {
        console.warn("Select or textarea element not found.");
        return;
    }

    const filename = select.value;
    if (!filename) return;

    textArea.value = program1;

    if (1==1) {
        return
    }

    try {
        const response = await fetch(`./xml/${filename}.xml`);
        if (!response.ok) throw new Error("File not found");
        const xmlText = await response.text();
        textArea.value = xmlText;
    } catch (error) {
        alert("Could not load XML file.");
        console.error(error);
    }
}



function loadXmlToWorkspace(workspace, xmlTextAreaId = "xmlTextArea") {
    const input = document.getElementById("xmlTextArea");
    try {
        const xml = (Blockly.Xml.textToDom || Blockly.utils.xml.textToDom)(input.value);
        Blockly.Xml.clearWorkspaceAndLoadFromXml(xml.documentElement || xml, workspace);
    } catch (e) {
        alert("Invalid XML format.");
        console.error(e);
    }
}


function generateCode() {
    const language = document.getElementById("languageSelect").value;
    let code;
    switch (language) {
        case "javascript":
            code = javascript.javascriptGenerator.workspaceToCode(Blockly.getMainWorkspace());
            break;
        case "python":
            code = python.pythonGenerator.workspaceToCode(Blockly.getMainWorkspace());
            break;
        case "php":
            code = php.phpGenerator.workspaceToCode(Blockly.getMainWorkspace());
            break;
        case "lua":
            code = lua.luaGenerator.workspaceToCode(Blockly.getMainWorkspace());
            break;
        case "dart":
            code = dart.dartGenerator.workspaceToCode(Blockly.getMainWorkspace());
            break;
        case "xml":
            const xmlDom = Blockly.Xml.workspaceToDom(Blockly.getMainWorkspace());
            code = Blockly.Xml.domToPrettyText(xmlDom);
            console.log("what: " + code);
            break;
        default:
            code = "// Select a language";
    }
    let codePanel = document.getElementById("codeOutput");
    codePanel.textContent = code;
    codePanel.classList.remove('prettyprinted');
    if (typeof PR === 'object') {
        PR.prettyPrint();
    }
}




const program1 = "<xml xmlns=\"https://developers.google.com/blockly/xml\">\n" +
    "    <block type=\"controls_if\" id=\"T@uh!F$F@~kSz:mbaZ1b\" x=\"70\" y=\"50\">\n" +
    "        <value name=\"IF0\">\n" +
    "            <block type=\"logic_compare\" id=\"qss+cVeqob:+wEzK:-v,\">\n" +
    "                <field name=\"OP\">EQ</field>\n" +
    "                <value name=\"A\">\n" +
    "                    <block type=\"math_arithmetic\" id=\"i-}_/KVAbx5gO0oWe`dW\">\n" +
    "                        <field name=\"OP\">ADD</field>\n" +
    "                        <value name=\"A\">\n" +
    "                            <shadow type=\"math_number\" id=\"snPm/FW)6#is^dRhW@wZ\">\n" +
    "                                <field name=\"NUM\">1</field>\n" +
    "                            </shadow>\n" +
    "                        </value>\n" +
    "                        <value name=\"B\">\n" +
    "                            <shadow type=\"math_number\" id=\"S-E@r?XfQ:.#!,9xT9Gh\">\n" +
    "                                <field name=\"NUM\">1</field>\n" +
    "                            </shadow>\n" +
    "                        </value>\n" +
    "                    </block>\n" +
    "                </value>\n" +
    "                <value name=\"B\">\n" +
    "                    <block type=\"math_number\" id=\":K|45GEq)1qQ$j!qT/e;\">\n" +
    "                        <field name=\"NUM\">2</field>\n" +
    "                    </block>\n" +
    "                </value>\n" +
    "            </block>\n" +
    "        </value>\n" +
    "        <statement name=\"DO0\">\n" +
    "            <block type=\"controls_repeat_ext\" id=\"}4s!BF#^Bemu5+Y/!zGm\">\n" +
    "                <value name=\"TIMES\">\n" +
    "                    <shadow type=\"math_number\" id=\"gE?H4,t~3qr#2D$*XDES\">\n" +
    "                        <field name=\"NUM\">3</field>\n" +
    "                    </shadow>\n" +
    "                </value>\n" +
    "                <statement name=\"DO\">\n" +
    "                    <block type=\"text_print\" id=\"0fgc4mkLa/~t#Q05n..:\">\n" +
    "                        <value name=\"TEXT\">\n" +
    "                            <shadow type=\"text\" id=\"W=/65^:#/Yc0stnSF9gl\">\n" +
    "                                <field name=\"TEXT\">abc</field>\n" +
    "                            </shadow>\n" +
    "                        </value>\n" +
    "                        <next>\n" +
    "                            <block type=\"text_print\" id=\"y=.xQL2C?N#ejsCtzSt[\">\n" +
    "                                <value name=\"TEXT\">\n" +
    "                                    <shadow type=\"text\" id=\";?ZYpt(sQ%6=x;:zA-oK\">\n" +
    "                                        <field name=\"TEXT\">abc</field>\n" +
    "                                    </shadow>\n" +
    "                                </value>\n" +
    "                            </block>\n" +
    "                        </next>\n" +
    "                    </block>\n" +
    "                </statement>\n" +
    "                <next>\n" +
    "                    <block type=\"controls_if\" id=\"$y0qM.kp,~=5?a|bDQ.?\">\n" +
    "                        <value name=\"IF0\">\n" +
    "                            <block type=\"logic_operation\" id=\"XgNtC_d;eN(hfH9n6Y|6\">\n" +
    "                                <field name=\"OP\">AND</field>\n" +
    "                                <value name=\"A\">\n" +
    "                                    <block type=\"logic_negate\" id=\"4JTSGXen?OYC}{nnvqlY\">\n" +
    "                                        <value name=\"BOOL\">\n" +
    "                                            <block type=\"logic_boolean\" id=\"hztLk#qxBVhk?Iy2twZf\">\n" +
    "                                                <field name=\"BOOL\">TRUE</field>\n" +
    "                                            </block>\n" +
    "                                        </value>\n" +
    "                                    </block>\n" +
    "                                </value>\n" +
    "                                <value name=\"B\">\n" +
    "                                    <block type=\"logic_boolean\" id=\"mA9uiqzK:p[Vfwv~UBb}\">\n" +
    "                                        <field name=\"BOOL\">TRUE</field>\n" +
    "                                    </block>\n" +
    "                                </value>\n" +
    "                            </block>\n" +
    "                        </value>\n" +
    "                        <statement name=\"DO0\">\n" +
    "                            <block type=\"text_print\" id=\"OFo}?Kgp9f%B9kO8HFwr\">\n" +
    "                                <value name=\"TEXT\">\n" +
    "                                    <shadow type=\"text\" id=\";)q%/|#E9$]KiI*2x{Lh\">\n" +
    "                                        <field name=\"TEXT\">abc</field>\n" +
    "                                    </shadow>\n" +
    "                                </value>\n" +
    "                            </block>\n" +
    "                        </statement>\n" +
    "                    </block>\n" +
    "                </next>\n" +
    "            </block>\n" +
    "        </statement>\n" +
    "    </block>\n" +
    "    <block type=\"controls_if\" id=\":bZ;-XHA/f{Zds5GF]]+\" x=\"70\" y=\"350\">\n" +
    "        <statement name=\"DO0\">\n" +
    "            <block type=\"controls_if\" id=\"jMDY}iOGH2HBTLBzjEbz\"></block>\n" +
    "        </statement>\n" +
    "    </block>\n" +
    "    <block type=\"controls_if\" id=\"KhLD5yd4(3#cG,Gdypq:\" x=\"70\" y=\"510\">\n" +
    "        <value name=\"IF0\">\n" +
    "            <block type=\"logic_compare\" id=\"iNOQUcLm)ZCF+X#8|TFs\">\n" +
    "                <field name=\"OP\">EQ</field>\n" +
    "            </block>\n" +
    "        </value>\n" +
    "    </block>\n" +
    "</xml>\n";
