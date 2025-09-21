export interface habit {
  habitName: string;
  frequency: habitFrequency[];
}
export interface habitFrequency {
  done: boolean;
}