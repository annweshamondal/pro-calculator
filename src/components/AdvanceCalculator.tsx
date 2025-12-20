import { Button } from "./shadcnui/button";
import { Input } from "./shadcnui/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "./shadcnui/select";

const AdvanceCalculator = () => {
	return (
		<div className="grid grid-cols-3 gap-8">
			<Input
				className="col-span-1"
				placeholder="Number 1"
			/>

			<Select>
				<SelectTrigger className="col-span-1 w-full">
					<SelectValue placeholder="Operators" />
				</SelectTrigger>
				<SelectContent>
					<SelectItem value="Add">Add</SelectItem>
					<SelectItem value="Subtract">Subtract</SelectItem>
					<SelectItem value="Multiply">Multiply</SelectItem>
					<SelectItem value="Divide">Divide</SelectItem>
				</SelectContent>
			</Select>

			<Input
				className="col-span-1"
				placeholder="Number 2"
			/>
			<Input
				className="col-span-2"
				placeholder="Total"
				disabled
			/>

			<Button className="">Calculate</Button>
			<Button
				className="col-span-3"
				variant={"destructive"}>
				Reset
			</Button>
		</div>
	);
};

export default AdvanceCalculator;
