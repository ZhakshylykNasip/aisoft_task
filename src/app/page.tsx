import WeighingGame from "@/components/WeighingGame";
import { Option } from "@/types";

//  позже можно заменить вызовом API
const mockOptions: Option[] = [
  {
    Text: "Сколько весит тыква",
    Number: 7,
    ImgUrl: "/assets/items/1.png",
  },
  {
    Text: "Сколько весит чайник",
    Number: 9,
    ImgUrl: "/assets/items/2.png",
  },
  {
    Text: "Сколько весит рыбка",
    Number: 8,
    ImgUrl: "/assets/items/3.png",
  },
];

export default function Home() {
  return (
    <main>
      <WeighingGame
        questionText="Взвесь предметы и животных"
        options={mockOptions}
      />
    </main>
  );
}
