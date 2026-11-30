import { useSelector } from "react-redux";
import type { RootState } from "@/app/store";

const useAppSelector = useSelector.withTypes<RootState>();

export default useAppSelector;
