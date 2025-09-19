export interface Payment {
    id: number;
    user_id: number;
    amount: number;
    status: string;
    method: string;
    created_at: string;
    updated_at: string;
}