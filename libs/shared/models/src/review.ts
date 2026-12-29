export interface ReviewRequest {
  name: string;
  stars: number;
  text: string;
}

export interface Review extends ReviewRequest {
  id: number;
  productId: number;
}
