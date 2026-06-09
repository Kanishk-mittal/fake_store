import axios from "axios";

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

export interface CartProduct {
  productId: number;
  quantity: number;
}

export interface Cart {
  id: number;
  userId: number;
  date: string;
  products: CartProduct[];
}

export interface LoginResult {
  success: boolean;
  data: string; // Will store token on success, or error message on failure
}

/**
 * Decodes a base64url-encoded JWT token and returns the userId from the 'sub' parameter.
 */
export function getUserIdFromToken(token: string): number | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    const base64Url = parts[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    const payload = JSON.parse(jsonPayload);
    return payload.sub ? Number(payload.sub) : null;
  } catch {
    return null;
  }
}

/**
 * Sends a POST request to authenticate the user.
 * On success, saves the token to document.cookie.
 * 
 * @param username The username
 * @param password The password
 * @returns An object containing success status and either the token or error message.
 */
export async function login(username: string, password: string): Promise<LoginResult> {
  const credentials = { username, password };

  try {
    const response = await axios.post("https://fakestoreapi.com/auth/login", credentials);
    const token = response.data.token;
    
    // Save token as a Cookie
    if (typeof window !== "undefined") {
      document.cookie = `token=${token}; path=/; max-age=86400; SameSite=Lax`;
    }
    
    return {
      success: true,
      data: token,
    };
  } catch (err: unknown) {
    console.error("API Error during login:", err);
    let errorMessage = "An unexpected error occurred.";
    
    if (axios.isAxiosError(err)) {
      errorMessage = err.response?.data?.message || err.response?.data || "Login failed.";
    } else if (err instanceof Error) {
      errorMessage = err.message;
    }
    
    return {
      success: false,
      data: errorMessage,
    };
  }
}

/**
 * Sends a POST request to register a new user.
 * 
 * @param username The username
 * @param email The email
 * @param password The password
 * @returns A boolean indicating whether registration was successful.
 */
export async function register(username: string, email: string, password: string): Promise<boolean> {
  const user = { username, email, password };

  try {
    const response = await axios.post("https://fakestoreapi.com/users", user);
    console.log(response.data);
    return true;
  } catch (err: unknown) {
    console.error("API Error during registration:", err);
    return false;
  }
}

/**
 * Fetches all products from the Fake Store API.
 * 
 * @returns An array of products
 */
export async function getProducts(): Promise<Product[]> {
  try {
    const response = await axios.get("https://fakestoreapi.com/products");
    return response.data;
  } catch (err: unknown) {
    console.error("API Error during fetching products:", err);
    return [];
  }
}

/**
 * Fetches detail about a single product.
 * 
 * @param id The product ID
 * @returns The product object or null if failed
 */
export async function getProduct(id: string | number): Promise<Product | null> {
  try {
    const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
    return response.data;
  } catch (err: unknown) {
    console.error(`API Error during fetching product ${id}:`, err);
    return null;
  }
}

/**
 * Fetches all carts and returns the one matching the active user's ID.
 * 
 * @param tokenParam Optional token passed from server context.
 * @returns The user's cart or null
 */
export async function getCarts(tokenParam?: string): Promise<Cart | null> {
  let token = tokenParam;

  // If no token was provided, try reading it from the client document.cookie
  if (!token && typeof window !== "undefined") {
    const match = document.cookie.match(/(^|;)\s*token\s*=\s*([^;]+)/);
    token = match ? match[2] : undefined;
  }

  if (!token) return null;

  const userId = getUserIdFromToken(token);
  if (userId === null) return null;

  try {
    const response = await axios.get("https://fakestoreapi.com/carts");
    const allCarts: Cart[] = response.data;
    const userCart = allCarts.find((cart) => cart.userId === userId);
    return userCart || null;
  } catch (err: unknown) {
    console.error("API Error during fetching carts:", err);
    return null;
  }
}

/**
 * Adds a product to the cart by making a PUT request.
 * 
 * @param productId The ID of the product to add
 * @returns A boolean indicating whether it succeeded
 */
export async function addToCart(productId: number): Promise<boolean> {
  let token: string | undefined;

  if (typeof window !== "undefined") {
    const match = document.cookie.match(/(^|;)\s*token\s*=\s*([^;]+)/);
    token = match ? match[2] : undefined;
  }

  if (!token) {
    console.error("No auth token found. Cannot add to cart.");
    return false;
  }

  const userId = getUserIdFromToken(token);
  if (userId === null) return false;

  try {
    // Get the current user's cart
    const userCart = await getCarts(token);
    
    let productsList: CartProduct[] = [];
    let cartId = 1;

    if (userCart) {
      cartId = userCart.id;
      // Copy existing products
      productsList = [...userCart.products];
      
      // Check if product already exists
      const existingProductIndex = productsList.findIndex(
        (p) => p.productId === productId
      );

      if (existingProductIndex > -1) {
        // Increment quantity
        productsList[existingProductIndex].quantity += 1;
      } else {
        // Add new product
        productsList.push({ productId, quantity: 1 });
      }
    } else {
      // No existing cart found, start a new one
      productsList = [{ productId, quantity: 1 }];
    }

    const payload = {
      userId,
      date: new Date().toISOString().split("T")[0],
      products: productsList,
    };

    // Update the cart
    const response = await axios.put(`https://fakestoreapi.com/carts/${cartId}`, payload);
    console.log("Cart updated successfully:", response.data);
    return true;
  } catch (err: unknown) {
    console.error("API Error during addToCart:", err);
    return false;
  }
}

/**
 * Clears the authentication token cookie.
 */
export function logout(): void {
  if (typeof window !== "undefined") {
    document.cookie = "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
  }
}
