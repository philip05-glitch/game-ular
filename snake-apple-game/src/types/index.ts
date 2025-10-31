export interface Snake {
    body: { x: number; y: number }[];
    direction: { x: number; y: number };
    length: number;
}

export interface Apple {
    position: { x: number; y: number };
}

export interface GameState {
    snake: Snake;
    apple: Apple;
    score: number;
    isGameOver: boolean;
}