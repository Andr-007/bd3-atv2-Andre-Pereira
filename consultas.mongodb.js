db['bd3-nosql-atv7'].find();

db['bd3-nosql-atv7'].find(
    {valor:{$gt:700}}
);

db['bd3-nosql-atv7'].find(
    {valor:{$lt:450}}
);

db['bd3-nosql-atv7'].find(
    {
        $and:[
            {valor:{$gte:500}},
            {valor:{$lte:950}}
        ]
    }
);