import Product from "@/models/product.model";
import { tool } from "ai";
import { z } from "zod";

export const createProduct = tool({
  description: "Create a new product in the database",
  inputSchema: z.object({
    name: z.string().min(1, "Name is required"),
    description: z.string().min(1, "Description is required"),
    price: z.number().min(0, "Price must be a positive number"),
  }),
  execute: async ({ name, description, price }) => {
    try {
      const product = await Product.create({ name, description, price });

      return JSON.stringify({
        success: true,
        message: "Product created successfully",
        data: product,
      });
    } catch (error) {
      return JSON.stringify({
        success: false,
        message: "Error creating product",
        error: error instanceof Error ? error.message : "Unknown error",
      });
    }
  },
});

export const getProducts = tool({
  description: "Get all products from the database",
  inputSchema: z.object({}),
  execute: async () => {
    try {
      const products = await Product.find();

      return JSON.stringify({
        success: true,
        message: "Products retrieved successfully",
        data: products,
      });
    } catch (error) {
      return JSON.stringify({
        success: false,
        message: "Error retrieving products",
        error: error instanceof Error ? error.message : "Unknown error",
      });
    }
  },
});

export const getProductById = tool({
  description: "Get a product by its ID from the database",
  inputSchema: z.object({
    id: z.string().min(1, "ID is required"),
  }),
  execute: async ({ id }) => {
    try {
      const product = await Product.findById(id);

      if (!product) {
        return JSON.stringify({
          success: false,
          message: "Product not found",
        });
      }

      return JSON.stringify({
        success: true,
        message: "Product retrieved successfully",
        data: product,
      });
    } catch (error) {
      return JSON.stringify({
        success: false,
        message: "Error retrieving product",
        error: error instanceof Error ? error.message : "Unknown error",
      });
    }
  },
});

export const updateProduct = tool({
  description: "Update a product by its ID in the database",
  inputSchema: z.object({
    id: z.string().min(1, "ID is required"),
    name: z.string().optional(),
    description: z.string().optional(),
    price: z.number().optional(),
  }),
  execute: async ({ id, name, description, price }) => {
    try {
      const product = await Product.findByIdAndUpdate(
        id,
        { name, description, price },
        { new: true },
      );

      if (!product) {
        return JSON.stringify({
          success: false,
          message: "Product not found",
        });
      }

      return JSON.stringify({
        success: true,
        message: "Product updated successfully",
        data: product,
      });
    } catch (error) {
      return JSON.stringify({
        success: false,
        message: "Error updating product",
        error: error instanceof Error ? error.message : "Unknown error",
      });
    }
  },
});

export const deleteProduct = tool({
  description: "Delete a product by its ID from the database",
  inputSchema: z.object({
    id: z.string().min(1, "ID is required"),
  }),
  execute: async ({ id }) => {
    try {
      const product = await Product.findByIdAndDelete(id);

      if (!product) {
        return JSON.stringify({
          success: false,
          message: "Product not found",
        });
      }

      return JSON.stringify({
        success: true,
        message: "Product deleted successfully",
        data: product,
      });
    } catch (error) {
      return JSON.stringify({
        success: false,
        message: "Error deleting product",
        error: error instanceof Error ? error.message : "Unknown error",
      });
    }
  },
});
