import "./styles.css";
import {startGame} from "./ui/game";
const root=document.querySelector<HTMLDivElement>("#app");
if(!root)throw new Error("Missing #app root");
startGame(root);
