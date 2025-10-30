CREATE TABLE `restaurants` (
	`id` int AUTO_INCREMENT NOT NULL,
	`externalId` varchar(255) NOT NULL,
	`name` varchar(255) NOT NULL,
	`address` text NOT NULL,
	`latitude` varchar(50) NOT NULL,
	`longitude` varchar(50) NOT NULL,
	`rating` varchar(10),
	`reviewCount` int,
	`priceLevel` int,
	`pizzaType` varchar(100),
	`phone` varchar(50),
	`website` text,
	`photoUrl` text,
	`aiSummary` text,
	`hasDelivery` boolean DEFAULT false,
	`hasDineIn` boolean DEFAULT true,
	`isOpenNow` boolean,
	`deliveryUrl` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `restaurants_id` PRIMARY KEY(`id`),
	CONSTRAINT `restaurants_externalId_unique` UNIQUE(`externalId`)
);
--> statement-breakpoint
CREATE TABLE `savedRestaurants` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`restaurantId` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `savedRestaurants_id` PRIMARY KEY(`id`)
);
