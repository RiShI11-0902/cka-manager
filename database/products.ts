
import db from "./index.js";
import { Product } from "./types.js";


export function addProduct( productData: Product ) : Promise<{ success: boolean; message: string, id: number }>  {
  return new Promise((resolve, reject) => {

    const {name, description, size, color, product_id} = productData
    const query = `
      INSERT INTO products (name, description, size, color, product_id, quantity)
      VALUES (?, ?, ?, ?, ?, ?)
    `;
    db.run(query, [name, description, size, color, product_id], function (err) {
      if (err) {
        return reject({ success: false, message: err.message });
      }
      resolve({ success: true, message: 'Product added successfully', id: this.lastID });
    });
  });
}


export function getAllProducts() : Promise<{ success: boolean; message: string, products: any }>{
  return new Promise((resolve, reject) => {
    db.all(`SELECT * FROM products`, [], (err, rows) => {
      if (err) {
        return reject({ success: false, message: err.message });
      }
      resolve({ success: true, message: "Products Fetched Successfully", products: rows });
    });
  });
}

export function getAllProductsId() : Promise<{ success: boolean; message: string, productsId: any }>{
  return new Promise((resolve, reject) => {
    db.all(`SELECT product_id FROM products`, [], (err, rows) => {
      if (err) {
        return reject({ success: false, message: err.message });
      }
      resolve({ success: true, message: "Products Fetched Successfully", productsId: rows });
    });
  });
}


