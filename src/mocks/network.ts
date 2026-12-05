import { network } from "@msw/react-native";
import { handlers } from "./handlers";

network.configure({ handlers });

export { network };
