# Database design

MongoDB is the datastore, accessed through Mongoose schemas and ObjectId references between collections. The MVP has separate collections for independently managed records and an `OrderItem` collection to make the documented product/order-item relationships explicit.

![Agritech entity relationship diagram](../diagrams/er-diagram.png)

## Collections

| Collection | Initial fields | References and constraints |
| --- | --- | --- |
| `users` | `name`, `email`, `passwordHash`, `role`, timestamps | Email is unique; `role` is `farmer` or `admin`. Never return `passwordHash` in API responses. |
| `farms` | `owner`, `farmName`, `location`, `size`, `sizeUnit` | `owner` references `User`. |
| `crops` | `farm`, `cropName`, `cropType`, `sowingDate`, `expectedHarvestDate`, `status` | `farm` references `Farm`. |
| `products` | `sku`, `name`, `category`, `description`, `price`, `stock`, `isActive`, timestamps | SKU is optional and unique; `price` and `stock` must be non-negative. |
| `orders` | `user`, `totalAmount`, `status`, timestamps | `user` references `User`; items are represented by `OrderItem` records. |
| `orderItems` | `order`, `product`, `productName`, `quantity`, `unitPrice`, timestamps | `order` references `Order`; `product` references `Product`. Product name and unit price are snapshotted at purchase time. |
| `farmActivities` (future) | `farm`, `activityType`, `description`, `date` | Not implemented in the MVP. |
| `soilRecords` (future) | `farm`, `moisture`, `pH`, `nitrogen`, `phosphorus`, `potassium`, `recordedAt` | Not implemented in the MVP. |
| `weatherRecords` (future) | `farm`, `location`, `temperature`, `humidity`, `rainfall`, `recordedAt` | Current weather is fetched on demand; records are not persisted yet. |

## Relationships

- One user owns many farms; each farm has one owner.
- One farm has many crops. Activities, soil records, and persisted weather records are future work.
- One user places many orders; each order belongs to one user.
- One order has many order items; each order item belongs to one order.
- One product can appear in many order items; each order item refers to one product.

References preserve ownership and allow records to be queried independently. Farmer ownership is enforced in API queries, rather than relying on ObjectId obscurity. Unique email/SKU and owner/farm/order lookup indexes are defined by the Mongoose models.

Order creation uses conditional stock decrements to prevent overselling and attempts to restore stock if writing an order fails. For production, wrap the multi-document order write in a MongoDB transaction on a replica set.
