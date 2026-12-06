import "./styles.css";
import {startBattleDemo} from "./ui/battle-demo";
const root=document.querySelector<HTMLDivElement>("#app");
if(!root)throw new Error("Missing #app root");
void startBattleDemo(root);
