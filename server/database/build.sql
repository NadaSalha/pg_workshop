
begin; 

drop table if exists users cascade;

create table users(
    id serial primary key , 
    name varchar(70) not null , 
    location varchar(100) not null
);


insert into users(name,location)
values('Ali','Gaza') , ('Nada','Gaza'),('Aysha','jhanam');
commit;