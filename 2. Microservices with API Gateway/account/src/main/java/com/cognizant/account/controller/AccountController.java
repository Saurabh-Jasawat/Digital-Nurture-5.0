package com.cognizant.account.controller;
import com.cognizant.account.model.Account;
import org.springframework.web.bind.annotation.*;
@RestController
public class AccountController{
@GetMapping("/accounts/{number}")
public Account get(@PathVariable String number){
return new Account(number,"Savings",234343);
}
}