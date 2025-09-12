import * as v from "valibot";
import { Categories, type Category } from "@team5/params";

export const searchRakutenItemsSchema = v.object({
  category: v.picklist(Categories as readonly Category[]),
});

export const rakutenItemSchema = v.object({
  name: v.string(),
  rakuten_product_id: v.string(),
  price: v.number(),
  image_url: v.nullable(v.string()),
  shop_name: v.string(),
  review_average: v.number(),
  review_count: v.number(),
  rakuten_purchase_link: v.string(),
  tags: v.array(v.string()),
});

export const searchRakutenItemsResponseSchema = v.object({
  success: v.boolean(),
  data: v.array(rakutenItemSchema),
});
