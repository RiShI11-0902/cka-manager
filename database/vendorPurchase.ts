import db from "./index.js";
import { Vendor } from "./types.js";

export function addVendorWithPurchases(
  vendor: Vendor
): Promise<{ success: boolean; message: string }> {
  return new Promise((resolve, reject) => {

    db.serialize(() => {
      db.run(
        `INSERT INTO vendors (name, email, address, mobile, date, invoiceNo) VALUES (?, ?, ?, ?, ?, ?)`,
        [
          vendor.name,
          vendor.email,
          vendor.address,
          vendor.mobile,
          vendor.date,
          vendor.invoiceNo,
        ],
        function (err) {
          if (err) return reject(err);

          const vendorId = this.lastID;

          // Insert purchases
          vendor.purchases.forEach((p) => {
            db.run(
              `INSERT INTO purchases (vendor_id, product_id, quantity, rate, total) VALUES (?, ?, ?, ?, ?)`,
              [vendorId, p.product_id, p.quantity, p.rate, p.total]
            );

            // Update stock quantity
            db.run(
              `UPDATE products SET quantity = quantity + ? WHERE product_id = ?`,
              [p.quantity, p.product_id]
            );
          });

          resolve({ success: true, message: "Vendor Added Successfully" });
        }
      );
    });
  });
}

export function getAllVendors(): Promise<{
  success: boolean;
  message: string;
  vendors: any[];
}> {
  return new Promise((resolve, reject) => {
    db.all(`SELECT * FROM vendors`, [], (err, vendors) => {
      if (err) {
        return reject({ success: false, message: err.message, vendors: [] });
      }

      if (!vendors || vendors.length === 0) {
        return resolve({ success: true, message: "No Vendors Found", vendors: [] });
      }

      const vendorIds = vendors.map((v: any) => v.id);

      db.all(
        `SELECT * FROM purchases WHERE vendor_id IN (${vendorIds.map(() => '?').join(',')})`,
        vendorIds,
        (err, purchases) => {
          if (err) {
            return reject({ success: false, message: err.message, vendors: [] });
          }

          // attach purchases to vendors
          const vendorMap: any = {};
          vendors.forEach((v: any) => {
            vendorMap[v.id] = { ...v, purchases: [] };
          });

          purchases.forEach((p: any) => {
            vendorMap[p.vendor_id].purchases.push(p);
          });

          resolve({
            success: true,
            message: "Vendors Fetched Successfully",
            vendors: Object.values(vendorMap),
          });
        }
      );
    });
  });
}


// export function getAllVendors(): Promise<{
//   success: boolean;
//   message: string;
//   vendors: any[];
// }> {
//   return new Promise((resolve, reject) => {
//     db.all(`SELECT * FROM vendors`, [], (err, rows) => {
//       if (err) {
//         console.log(err.message);
        
//         return reject({ success: false, message: err.message, vendors: [] });
//       }

//       // if (!vendors || vendors.length === 0) {
//       //   return resolve({ success: true, message: "No Vendors Found", vendors: [] });
//       // }

//       // const vendorIds = vendors.map((v: any) => v.id);

//       resolve({
//         success: true,
//         message: "Vendors Fetched Successfully",
//         vendors: rows,
//       });

//       // db.all(
//       //   `SELECT * FROM vendors WHERE vendor_id IN (${vendorIds.map(() => '?').join(',')})`,
//       //   vendorIds,
//       //   (err, purchases: any[]) => {
//       //     if (err) {
//       //       return reject({ success: false, message: err.message, vendors: [] });
//       //     }

//       //     const vendorMap: any = {};
//       //     vendors.forEach((v: any) => {
//       //       vendorMap[v.id] = { ...v, purchases: [] };
//       //     });

//       //     purchases.forEach((p: any) => {
//       //       vendorMap[p.vendor_id].purchases.push(p);
//       //     });

//       //     resolve({
//       //       success: true,
//       //       message: "Vendors Fetched Successfully",
//       //       vendors: Object.values(vendorMap),
//       //     });
//       //   }
//       // );
//     });
//   });
// }
