package com.intellidesk.ticket;
import jakarta.persistence.*;
import java.time.LocalDateTime;
@Entity @Table(name="support_tickets")
public class Ticket {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(nullable=false,length=140) private String title;
 @Column(nullable=false,length=3000) private String description;
 @Column(nullable=false,length=100) private String requesterName;
 @Column(nullable=false,length=160) private String requesterEmail;
 @Enumerated(EnumType.STRING) @Column(nullable=false,length=30) private TicketCategory category=TicketCategory.OTHER;
 @Enumerated(EnumType.STRING) @Column(nullable=false,length=20) private TicketPriority priority=TicketPriority.MEDIUM;
 @Enumerated(EnumType.STRING) @Column(nullable=false,length=20) private TicketStatus status=TicketStatus.OPEN;
 @Column(length=3000) private String aiSuggestion;
 @Column(nullable=false) private LocalDateTime createdAt;
 @Column(nullable=false) private LocalDateTime updatedAt;
 @PrePersist void createDates(){createdAt=LocalDateTime.now();updatedAt=createdAt;}
 @PreUpdate void updateDate(){updatedAt=LocalDateTime.now();}
 public Long getId(){return id;} public String getTitle(){return title;} public void setTitle(String v){title=v;}
 public String getDescription(){return description;} public void setDescription(String v){description=v;}
 public String getRequesterName(){return requesterName;} public void setRequesterName(String v){requesterName=v;}
 public String getRequesterEmail(){return requesterEmail;} public void setRequesterEmail(String v){requesterEmail=v;}
 public TicketCategory getCategory(){return category;} public void setCategory(TicketCategory v){category=v;}
 public TicketPriority getPriority(){return priority;} public void setPriority(TicketPriority v){priority=v;}
 public TicketStatus getStatus(){return status;} public void setStatus(TicketStatus v){status=v;}
 public String getAiSuggestion(){return aiSuggestion;} public void setAiSuggestion(String v){aiSuggestion=v;}
 public LocalDateTime getCreatedAt(){return createdAt;} public LocalDateTime getUpdatedAt(){return updatedAt;}
}
