
const API_URL = "http://192.168.11.181:3000";


export async function apiRequest<T = any>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });

    
    if (!response.ok) {
      let message = "Une erreur est survenue";

      try {
        const erreur = await response.json();
        message = erreur.message || message;
      } catch {
        message = response.statusText || message;
      }

      throw new Error(
        `Erreur HTTP ${response.status}: ${message}`
      );
    }


    if (response.status === 204) {
      return null as T;
    }


    return (await response.json()) as T;

  } catch (error) {
    console.error("Erreur API :", error);

    if (error instanceof TypeError) {
      throw new Error(
        "Impossible de contacter le serveur. Vérifiez votre connexion."
      );
    }

    throw error;
  }
}
