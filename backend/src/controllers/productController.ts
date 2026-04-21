import asyncHandler from 'express-async-handler';
import { Request, Response } from 'express';
import prisma from '../lib/prisma';
import { z } from 'zod';

const productSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  price: z.number().positive(),
  stock: z.number().int().nonnegative().default(0),
});

// @desc    Get all products
// @route   GET /api/v1/products
// @access  Protected
const getProducts = asyncHandler(async (req: Request, res: Response) => {
  const products = await prisma.product.findMany({
    include: { user: { select: { email: true } } },
  });
  res.json(products);
});

// @desc    Get single product
// @route   GET /api/v1/products/:id
// @access  Protected
const getProductById = asyncHandler(async (req: Request, res: Response) => {
  const product = await prisma.product.findUnique({
    where: { id: req.params.id as string },
    include: { user: { select: { email: true } } },
  });

  if (product) {
    res.json(product);
  } else {
    res.status(404);
    throw new Error('Product not found');
  }
});

// @desc    Create a product
// @route   POST /api/v1/products
// @access  Protected/Admin
const createProduct = asyncHandler(async (req: Request, res: Response) => {
  const validatedData = productSchema.parse(req.body);
  const { name, description, price, stock } = validatedData;

  const product = await prisma.product.create({
    data: {
      name,
      description,
      price,
      stock,
      userId: req.user.id,
    },
  });

  res.status(201).json(product);
});

// @desc    Update a product
// @route   PUT /api/v1/products/:id
// @access  Protected/Admin
const updateProduct = asyncHandler(async (req: Request, res: Response) => {
  const validatedData = productSchema.partial().parse(req.body);
  
  const product = await prisma.product.findUnique({ where: { id: req.params.id as string } });

  if (product) {
    const updatedProduct = await prisma.product.update({
      where: { id: req.params.id as string },
      data: validatedData,
    });
    res.json(updatedProduct);
  } else {
    res.status(404);
    throw new Error('Product not found');
  }
});

// @desc    Delete a product
// @route   DELETE /api/v1/products/:id
// @access  Protected/Admin
const deleteProduct = asyncHandler(async (req: Request, res: Response) => {
  const product = await prisma.product.findUnique({ where: { id: req.params.id as string } });

  if (product) {
    await prisma.product.delete({ where: { id: req.params.id as string } });
    res.json({ message: 'Product removed' });
  } else {
    res.status(404);
    throw new Error('Product not found');
  }
});

export { getProducts, getProductById, createProduct, updateProduct, deleteProduct };
