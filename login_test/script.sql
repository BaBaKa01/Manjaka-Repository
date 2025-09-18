create database login_react;
use login_react;

create table users (
    id int not null auto_increment,
    name varchar(100) not null,
    email varchar(100) not null,
    password varchar(255) not null,
    primary key (id)
);