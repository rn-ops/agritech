# Database design

MongoDB is the planned datastore, with Mongoose schemas and ObjectId references between collections. The model favors separate collections for independently managed records and an `OrderItem` collection to make the documented product/order-item relationships explicit.

![Agritech entity relationship diagram](../diagrams/er-diagram.png)

## Collections

| Collection | Initial fields | References and constraints |
| --- | --- | --- |
| `users` | `name`, `email`, `passwordHash`, `phone`, `address`, `role` | Email is unique; `role` is `farmer` or `admin`. Never return `passwordHash` in API responses. |
| `farms` | `owner`, `farmName`, `location`, `size`, `sizeUnit` | `owner` references `User`. |
| `crops` | `farm`, `cropName`, `cropType`, `sowingDate`, `expectedHarvestDate`, `status` | `farm` references `Farm`. |
| `products` | `name`, `category`, `description`, `price`, `stock` | `price` and `stock` must be non-negative. |
| `orders` | `user`, `totalAmount`, `status`, `createdAt` | `user` references `User`; items are represented by `OrderItem` records. |
| `orderItems` | `order`, `product`, `quantity`, `unitPrice` | `order` references `Order`; `product` references `Product`. Record `unitPrice` at purchase time. |
| `farmActivities` | `farm`, `activityType`, `description`, `date` | `farm` references `Farm`. |
| `soilRecords` | `farm`, `moisture`, `pH`, `nitrogen`, `phosphorus`, `potassium`, `recordedAt` | `farm` references `Farm`. |
| `weatherRecords` | `farm`, `location`, `temperature`, `humidity`, `rainfall`, `recordedAt` | `farm` references `Farm`; optionally tied to a farm location. |

## Relationships

- One user owns many farms; each farm has one owner.
- One farm has many crops, activities, soil records, and weather records.
- One user places many orders; each order belongs to one user.
- One order has many order items; each order item belongs to one order.
- One product can appear in many order items; each order item refers to one product.

References preserve ownership and allow records to be queried independently. Enforce farmer ownership in API authorization checks, rather than relying on ObjectId obscurity. Define indexes for unique user email and common owner/farm/date lookups when implementing the schemas.
