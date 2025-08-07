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

    if (filename === 'program2') {
       textArea.value = program2;
    } else {
        textArea.value = program1;
    }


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

const program2 = "<xml xmlns=\"https://developers.google.com/blockly/xml\">\n" +
    "  <variables>\n" +
    "    <variable id=\"_B_E*Y0K$9o[3/J~k(_g\">pet</variable>\n" +
    "    <variable id=\"2B~QvD0PXYI-cO8Iklgj\">timer</variable>\n" +
    "  </variables>\n" +
    "  <block type=\"variables_set\" id=\"setTimer\" x=\"70\" y=\"40\">\n" +
    "    <field name=\"VAR\" id=\"2B~QvD0PXYI-cO8Iklgj\">timer</field>\n" +
    "    <value name=\"VALUE\">\n" +
    "      <shadow type=\"math_number\" id=\"r#;@Ia?##tym~QgSOZ;I\">\n" +
    "        <field name=\"NUM\">3</field>\n" +
    "      </shadow>\n" +
    "    </value>\n" +
    "    <next>\n" +
    "      <block type=\"controls_whileUntil\" id=\"whileTimer\">\n" +
    "        <field name=\"MODE\">WHILE</field>\n" +
    "        <value name=\"BOOL\">\n" +
    "          <block type=\"logic_compare\" id=\"eFc@2TF#5d;iF$,vWnJw\">\n" +
    "            <field name=\"OP\">GT</field>\n" +
    "            <value name=\"A\">\n" +
    "              <block type=\"variables_get\" id=\"nYYPW1HD@kPO=J_d|=?B\">\n" +
    "                <field name=\"VAR\" id=\"2B~QvD0PXYI-cO8Iklgj\">timer</field>\n" +
    "              </block>\n" +
    "            </value>\n" +
    "            <value name=\"B\">\n" +
    "              <shadow type=\"math_number\" id=\",Mi?i)76MQ~5PgZsO,]F\">\n" +
    "                <field name=\"NUM\">0</field>\n" +
    "              </shadow>\n" +
    "            </value>\n" +
    "          </block>\n" +
    "        </value>\n" +
    "        <statement name=\"DO\">\n" +
    "          <block type=\"text_print\" id=\"|vo|+4bRcnF9|**4dje}\">\n" +
    "            <value name=\"TEXT\">\n" +
    "              <block type=\"text_join\" id=\"n0%kkK+Gv;?/M-0LA+up\">\n" +
    "                <mutation items=\"2\"></mutation>\n" +
    "                <value name=\"ADD0\">\n" +
    "                  <shadow type=\"text\" id=\"~c$X7dJ,LGjUoeTNR3Tl\">\n" +
    "                    <field name=\"TEXT\">Rocket</field>\n" +
    "                  </shadow>\n" +
    "                </value>\n" +
    "                <value name=\"ADD1\">\n" +
    "                  <block type=\"variables_get\" id=\"cpqhG{+N}(w|ItE0qd[4\">\n" +
    "                    <field name=\"VAR\" id=\"2B~QvD0PXYI-cO8Iklgj\">timer</field>\n" +
    "                  </block>\n" +
    "                </value>\n" +
    "              </block>\n" +
    "            </value>\n" +
    "            <next>\n" +
    "              <block type=\"variables_set\" id=\"NWBTRjr_+(!oQ_Q4IG~0\">\n" +
    "                <field name=\"VAR\" id=\"2B~QvD0PXYI-cO8Iklgj\">timer</field>\n" +
    "                <value name=\"VALUE\">\n" +
    "                  <block type=\"math_arithmetic\" id=\"s`9EK/vhu^v[lu5IjK!^\">\n" +
    "                    <field name=\"OP\">MINUS</field>\n" +
    "                    <value name=\"A\">\n" +
    "                      <block type=\"variables_get\" id=\"HrzOB8ns(eZ9xQk+ojh(\">\n" +
    "                        <field name=\"VAR\" id=\"2B~QvD0PXYI-cO8Iklgj\">timer</field>\n" +
    "                      </block>\n" +
    "                    </value>\n" +
    "                    <value name=\"B\">\n" +
    "                      <shadow type=\"math_number\" id=\"2$;qq8@Z=.H7hkvgct;8\">\n" +
    "                        <field name=\"NUM\">1</field>\n" +
    "                      </shadow>\n" +
    "                    </value>\n" +
    "                  </block>\n" +
    "                </value>\n" +
    "              </block>\n" +
    "            </next>\n" +
    "          </block>\n" +
    "        </statement>\n" +
    "        <next>\n" +
    "          <block type=\"controls_repeat_ext\" id=\"C(A!k6VWPb0l,{Qri/Q-\">\n" +
    "            <value name=\"TIMES\">\n" +
    "              <shadow type=\"math_number\" id=\"`5i4||:BnGfljQhV?OA$\">\n" +
    "                <field name=\"NUM\">10</field>\n" +
    "              </shadow>\n" +
    "            </value>\n" +
    "            <statement name=\"DO\">\n" +
    "              <block type=\"text_print\" id=\"osN!*mEC+dN/cG$wjIOP\">\n" +
    "                <value name=\"TEXT\">\n" +
    "                  <shadow type=\"text\" id=\"O+W4T2T8eOU;4+5nsu*x\">\n" +
    "                    <field name=\"TEXT\">GO!</field>\n" +
    "                  </shadow>\n" +
    "                </value>\n" +
    "              </block>\n" +
    "            </statement>\n" +
    "            <next>\n" +
    "              <block type=\"text_print\" id=\"PtkDo|W8-Zk3%0rgoHW2\">\n" +
    "                <value name=\"TEXT\">\n" +
    "                  <shadow type=\"text\" id=\"hm1bZj)/a6{c!D!Hgjra\">\n" +
    "                    <field name=\"TEXT\">abc</field>\n" +
    "                  </shadow>\n" +
    "                </value>\n" +
    "                <next>\n" +
    "                  <block type=\"controls_if\" id=\"}qb4uw[/YqP=KnB9wyN^\">\n" +
    "                    <value name=\"IF0\">\n" +
    "                      <block type=\"logic_compare\" id=\"6WZD#M[(V8+E_HA:zT,t\">\n" +
    "                        <field name=\"OP\">LTE</field>\n" +
    "                        <value name=\"A\">\n" +
    "                          <block type=\"math_arithmetic\" id=\"Sg~=0muvm)L3A/_:86Wh\">\n" +
    "                            <field name=\"OP\">ADD</field>\n" +
    "                            <value name=\"A\">\n" +
    "                              <shadow type=\"math_number\" id=\"aR3pM74:u0/rm*]ngsj(\">\n" +
    "                                <field name=\"NUM\">1</field>\n" +
    "                              </shadow>\n" +
    "                            </value>\n" +
    "                            <value name=\"B\">\n" +
    "                              <shadow type=\"math_number\" id=\"-40F7Gxcls/(o_YjY;po\">\n" +
    "                                <field name=\"NUM\">1</field>\n" +
    "                              </shadow>\n" +
    "                            </value>\n" +
    "                          </block>\n" +
    "                        </value>\n" +
    "                        <value name=\"B\">\n" +
    "                          <block type=\"math_number\" id=\"RP@EaY$|?E#ksm#eB:nJ\">\n" +
    "                            <field name=\"NUM\">123</field>\n" +
    "                          </block>\n" +
    "                        </value>\n" +
    "                      </block>\n" +
    "                    </value>\n" +
    "                  </block>\n" +
    "                </next>\n" +
    "              </block>\n" +
    "            </next>\n" +
    "          </block>\n" +
    "        </next>\n" +
    "      </block>\n" +
    "    </next>\n" +
    "  </block>\n" +
    "  <block type=\"variables_set\" id=\"setPet\" x=\"70\" y=\"430\">\n" +
    "    <field name=\"VAR\" id=\"_B_E*Y0K$9o[3/J~k(_g\">pet</field>\n" +
    "    <value name=\"VALUE\">\n" +
    "      <shadow type=\"text\" id=\"gEOF?l%X7AjXqlK)9*Iq\">\n" +
    "        <field name=\"TEXT\">cat</field>\n" +
    "      </shadow>\n" +
    "    </value>\n" +
    "    <next>\n" +
    "      <block type=\"controls_if\" id=\"ifCat\">\n" +
    "        <value name=\"IF0\">\n" +
    "          <block type=\"logic_compare\" id=\"r,2*m(rP`oc=^5jaE9Nz\">\n" +
    "            <field name=\"OP\">EQ</field>\n" +
    "            <value name=\"A\">\n" +
    "              <block type=\"variables_get\" id=\"NP3-eKOi-c}$G~5e]J5N\">\n" +
    "                <field name=\"VAR\" id=\"_B_E*Y0K$9o[3/J~k(_g\">pet</field>\n" +
    "              </block>\n" +
    "            </value>\n" +
    "            <value name=\"B\">\n" +
    "              <shadow type=\"text\" id=\"qh;?3_G_6?5sz()zP[$O\">\n" +
    "                <field name=\"TEXT\">cat</field>\n" +
    "              </shadow>\n" +
    "            </value>\n" +
    "          </block>\n" +
    "        </value>\n" +
    "        <statement name=\"DO0\">\n" +
    "          <block type=\"text_print\" id=\"F}GL*P[.?@XEF-NI3q~5\">\n" +
    "            <value name=\"TEXT\">\n" +
    "              <shadow type=\"text\" id=\"%cavq,2Y=mpB9?A#b?i1\">\n" +
    "                <field name=\"TEXT\">Meow!</field>\n" +
    "              </shadow>\n" +
    "            </value>\n" +
    "          </block>\n" +
    "        </statement>\n" +
    "      </block>\n" +
    "    </next>\n" +
    "  </block>\n" +
    "  <block type=\"controls_if\" id=\"x~q)#M]q_7o*o;DixTS_\" x=\"70\" y=\"570\">\n" +
    "    <statement name=\"DO0\">\n" +
    "      <block type=\"controls_if\" id=\"N,-|P@|a3-S=e(8pi`=%\"></block>\n" +
    "    </statement>\n" +
    "  </block>\n" +
    "</xml>\n";
